import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { CheckCircle } from 'lucide-react';
import { useCartStore } from '../../shared/store/useCartStore';

const IMAGE_BASE_URL = 'https://store-api.softclub.tj/images/';
const DISCOUNT_CODE = 'Bot+';
const DISCOUNT_PERCENT = 5.55;

/*
  Схема валидации Formik через Yup.
  Все поля обязательны для заполнения.
*/
const validationSchema = Yup.object({
  firstName:     Yup.string().required('Required'),
  lastName:      Yup.string().required('Required'),
  streetAddress: Yup.string().required('Required'),
  townCity:      Yup.string().required('Required'),
  phone:         Yup.string().required('Required'),
  email:         Yup.string().email('Invalid email').required('Required'),
});

type FormValues = {
  firstName: string;
  lastName: string;
  streetAddress: string;
  townCity: string;
  phone: string;
  email: string;
};

type PaymentMethod = 'bank' | 'cash';

export const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [couponCode, setCouponCode] = useState('');
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [showBotToast, setShowBotToast] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [displayTotal, setDisplayTotal] = useState(0);
  
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /*
    Защищаем cartItems от повреждённых данных из localStorage.
  */
  const safeCartItems = cartItems.map((item) => ({
    ...item,
    cartQuantity: typeof item.cartQuantity === 'number' && item.cartQuantity >= 1
      ? item.cartQuantity
      : 1,
  }));

  const subtotal = safeCartItems.reduce(
    (sum, item) => sum + (item.hasDiscount ? item.discountPrice : item.price) * item.cartQuantity,
    0
  );

  const discountAmount = isDiscountApplied ? (subtotal * DISCOUNT_PERCENT) / 100 : 0;
  const total = subtotal - discountAmount;

  // Синхронизируем displayTotal с актуальным total до момента запуска анимации
  useEffect(() => {
    if (!isCheckingOut) {
      setDisplayTotal(total);
    }
  }, [total, isCheckingOut]);

  /*
    Анимация "Счетчик":
    Плавно уменьшаем цену до нуля за 2 секунды.
  */
  const startCounterAnimation = () => {
    setIsCheckingOut(true);
    const startValue = total;
    const duration = 2000;
    const startTime = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const current = startValue * (1 - progress);
      setDisplayTotal(current);

      if (progress === 1) {
        if (timerRef.current) clearInterval(timerRef.current);
        setTimeout(() => {
          clearCart();
          navigate('/');
        }, 800);
      }
    }, 16);
  };

  const handleApplyCoupon = () => {
    if (couponCode.trim() === DISCOUNT_CODE) {
      setIsDiscountApplied(true);
      setShowBotToast(true);
      setTimeout(() => setShowBotToast(false), 3500);
    } else {
      alert('Invalid Coupon Code');
    }
  };

  const formik = useFormik<FormValues>({
    initialValues: {
      firstName: '',
      lastName: '',
      streetAddress: '',
      townCity: '',
      phone: '',
      email: '',
    },
    validationSchema,
    onSubmit: () => {
      startCounterAnimation();
    },
  });

  const formFields: { name: keyof FormValues; placeholder: string; type: string }[] = [
    { name: 'firstName',     placeholder: 'First name',     type: 'text' },
    { name: 'lastName',      placeholder: 'Last name',      type: 'text' },
    { name: 'streetAddress', placeholder: 'Street address', type: 'text' },
    { name: 'townCity',      placeholder: 'Town/City',      type: 'text' },
    { name: 'phone',         placeholder: 'Phone number',   type: 'tel' },
    { name: 'email',         placeholder: 'Email address',  type: 'email' },
  ];

  return (
    <div className="max-w-[1250px] mx-auto px-4 lg:px-8 py-8 font-poppins relative">
      
      {/* ——— Toast "BOT" ——— */}
{showBotToast && (
  <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-[999] flex items-center justify-center animate-bounce">
    <div className="bg-gradient-to-br from-[#DB4444] to-rose-600 px-16 py-6 rounded-2xl shadow-[0_20px_50px_rgba(219,68,68,0.5)] border border-white/30 backdrop-blur-md transition-all duration-500 scale-105">
      <h2 className="text-5xl font-black text-white tracking-[0.3em] uppercase drop-shadow-xl">
        BOT!!!
      </h2>
      <div className="absolute -top-3 -right-3 text-3xl animate-ping">🎉</div>
    </div>
  </div>
)}

      {/* ─── Toast Success Checkout ─── */}
      {isCheckingOut && (
        <div className="fixed inset-0 z-[90] bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center text-center">
          <div className="bg-white p-10 rounded-2xl shadow-2xl flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-300">
            <CheckCircle size={80} className="text-green-500 animate-bounce" />
            <h2 className="text-3xl font-bold text-gray-800">Order Placed Successfully!</h2>
            <div className="text-6xl font-black text-[#DB4444] tabular-nums">
              ${displayTotal.toFixed(2)}
            </div>
            <p className="text-gray-500">Processing your payment, please wait...</p>
          </div>
        </div>
      )}

      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-10">
        <Link to="/products" className="hover:text-black transition-colors">Product</Link>
        <span>/</span>
        <Link to="/cart" className="hover:text-black transition-colors">View Cart</Link>
        <span>/</span>
        <span className="text-black font-medium">CheckOut</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-14 pb-20">
        
        {/* Форма */}
        <div className="flex-1">
          <h1 className="text-2xl font-medium mb-8">Billing Details</h1>
          <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
            {formFields.map(({ name, placeholder, type }) => (
              <div key={name} className="flex flex-col gap-1">
                <input
                  {...formik.getFieldProps(name)}
                  type={type}
                  placeholder={placeholder}
                  className={`w-full bg-[#F5F5F5] border-none rounded px-4 py-3 text-sm focus:ring-1 focus:ring-gray-300 outline-none transition-all ${
                    formik.touched[name] && formik.errors[name] ? 'ring-1 ring-red-400' : ''
                  }`}
                />
                {formik.touched[name] && formik.errors[name] && (
                  <span className="text-[10px] text-red-500 ml-1">Required</span>
                )}
              </div>
            ))}
            
            <label className="flex items-center gap-3 cursor-pointer mt-4">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#DB4444]" />
              <span className="text-sm font-light">Save this information for faster check-out next time</span>
            </label>
          </form>
        </div>

        {/* Сводка заказа */}
        <div className="lg:w-[460px] flex flex-col gap-8 pt-4">
          <div className="flex flex-col gap-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {safeCartItems.map((item) => {
              const unitPrice = item.hasDiscount ? item.discountPrice : item.price;
              return (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-50 flex items-center justify-center p-1 rounded">
                      <img
                        src={`${IMAGE_BASE_URL}${item.image}`}
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/placeholder.avif'; }}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="text-sm font-medium">{item.productName}</span>
                  </div>
                  <span className="text-sm font-semibold">${(unitPrice * item.cartQuantity).toFixed(2)}</span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-4 text-sm border-b border-gray-200 pb-4">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between items-center h-8 relative overflow-hidden">
              <span className="font-bold text-lg">Total:</span>
              <div className="flex items-center gap-3">
                {/* Анимация зачеркнутой старой цены */}
                <span className={`text-gray-400 line-through transition-all duration-500 absolute right-0 ${
                  isDiscountApplied ? 'opacity-100 -translate-x-[80px]' : 'opacity-0 translate-x-10'
                }`}>
                  ${subtotal.toFixed(2)}
                </span>
                {/* Основная цена */}
                <span className={`font-black text-xl transition-all duration-500 ${
                  isDiscountApplied ? 'text-[#DB4444]' : 'text-black'
                }`}>
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <label className="flex items-center gap-3 cursor-pointer group justify-between">
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === 'bank'}
                  onChange={() => setPaymentMethod('bank')}
                  className="w-4 h-4 accent-black"
                />
                <span className="text-sm">Bank</span>
              </div>
              <div className="flex gap-2">
                <img src="https://img.icons8.com/color/48/000000/visa.png" className="h-4" alt="visa" />
                <img src="https://img.icons8.com/color/48/000000/mastercard.png" className="h-4" alt="master" />
              </div>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'cash'}
                onChange={() => setPaymentMethod('cash')}
                className="w-4 h-4 accent-black"
              />
              <span className="text-sm">Cash on delivery</span>
            </label>
          </div>

          <div className="flex gap-4 mt-2">
            <input
              type="text"
              placeholder="Coupon Code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-1 border border-black rounded px-4 py-3 text-sm outline-none"
            />
            <button
              onClick={handleApplyCoupon}
              className="bg-[#DB4444] text-white px-8 py-3 rounded font-medium hover:bg-[#c23b3b] transition-all"
            >
              Apply
            </button>
          </div>

          <button
            onClick={() => formik.handleSubmit()}
            disabled={isCheckingOut}
            className="bg-[#DB4444] text-white py-4 rounded font-bold hover:bg-[#c23b3b] transition-all mt-4 disabled:opacity-50"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};
