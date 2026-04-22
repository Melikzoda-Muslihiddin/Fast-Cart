import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, RefreshCw, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import { useCartStore } from '../../shared/store/useCartStore';

const IMAGE_BASE_URL = 'https://store-api.softclub.tj/images/';
const PROMO_CODE = 'Botoi ustod Muhammadsurur';
const DISCOUNT_RATE = 0.05;

export const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCartStore();

  /*
    Защищаем данные корзины от повреждённых значений из localStorage (persist).
    Если cartQuantity отсутствует или не является числом — подставляем 1.
    Это предотвращает TypeError на строке .padStart() при рендере старых данных.
  */
  const safeCartItems = cartItems.map((item) => ({
    ...item,
    cartQuantity: typeof item.cartQuantity === 'number' && item.cartQuantity >= 1
      ? item.cartQuantity
      : 1,
  }));

  const [couponCode, setCouponCode] = useState('');
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);
  const [showBotModal, setShowBotModal] = useState(false);
  const [updateToast, setUpdateToast] = useState(false);



  const subtotal = safeCartItems.reduce(
    (sum, item) => sum + (item.hasDiscount ? item.discountPrice : item.price) * item.cartQuantity,
    0
  );
  const discountAmount = isDiscountApplied ? Math.round(subtotal * DISCOUNT_RATE) : 0;
  const total = subtotal - discountAmount;

  const fmt = (n: number) => n.toFixed(2);

  const handleApplyCoupon = () => {
    if (couponCode.trim() === PROMO_CODE) {
      setIsDiscountApplied(true);
      setShowBotModal(true);
      setTimeout(() => setShowBotModal(false), 3500);
    } else {
      alert('Промокод неверный. Попробуйте ещё раз.');
    }
  };

  const handleUpdateCart = () => {
    setUpdateToast(true);
    setTimeout(() => setUpdateToast(false), 2000);
  };

  if (safeCartItems.length === 0) {
    return (
      <div className="max-w-[1250px] mx-auto px-4 lg:px-8 py-24 font-poppins flex flex-col items-center gap-6 text-center">
        <h1 className="text-3xl font-semibold">Your cart is empty</h1>
        <p className="text-gray-500">Looks like you haven't added anything yet.</p>
        <Link to="/" className="bg-[#DB4444] hover:bg-[#c23b3b] text-white px-10 py-3.5 rounded-md font-medium transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1250px] mx-auto px-4 lg:px-8 py-8 font-poppins relative">

      {/* Модалка "Botoi ustod Muhammadsurur" Easter Egg */}
      {showBotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="relative bg-gradient-to-br from-[#DB4444] to-[#8b0000] text-white rounded-2xl px-12 py-14 text-center shadow-2xl max-w-sm w-full mx-4 animate-bounce-once">
            <div className="text-[96px] font-black leading-none tracking-widest mb-4">BOT'S</div>
            <p className="text-xl font-semibold mb-2">🎉 Промокод применён!</p>
            <p className="text-sm opacity-80">Скидка 5% успешно активирована. Вы — бот?</p>
            <div className="mt-6 text-3xl animate-spin inline-block">🤖</div>
          </div>
        </div>
      )}

      {/* Toast "Update Cart" */}
      {updateToast && (
        <div className="fixed top-6 right-6 z-50 bg-green-500 text-white text-sm px-5 py-3 rounded-md shadow-lg transition-all">
          ✓ Корзина обновлена
        </div>
      )}



      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-400 mb-10">
        <Link to="/" className="hover:text-black transition-colors">Home</Link>
        <span>/</span>
        <span className="text-black font-medium">Cart</span>
      </nav>

      {/* Заголовок таблицы — виден только на десктопе */}
      <div className="hidden md:grid grid-cols-[2.5fr_1fr_1.2fr_1fr_auto] gap-4 bg-white shadow-sm rounded-md px-6 py-4 mb-4 text-sm font-medium text-gray-700">
        <span>Product</span>
        <span>Price</span>
        <span>Quantity</span>
        <span>Subtotal</span>
        <span />
      </div>

      {/* Товары — таблица на десктопе, карточки на мобиле */}
      <div className="flex flex-col gap-3">
        {safeCartItems.map((item) => {
          const unitPrice = item.hasDiscount ? item.discountPrice : item.price;
          const lineTotal = unitPrice * item.cartQuantity;
          const imageUrl = item.image ? `${IMAGE_BASE_URL}${item.image}` : '/images/placeholder.png';

          return (
            <div
              key={item.id}
              className="bg-white shadow-sm rounded-md px-4 md:px-6 py-4 flex flex-col md:grid md:grid-cols-[2.5fr_1fr_1.2fr_1fr_auto] md:gap-4 md:items-center gap-3"
            >
              {/* Продукт */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#F5F5F5] rounded flex items-center justify-center p-1.5 flex-shrink-0">
                  <img
                    src={imageUrl}
                    alt={item.productName}
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/placeholder.png'; }}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-sm font-medium line-clamp-2">{item.productName}</span>
              </div>

              {/* Мобильная строка: цена + subtotal + удалить */}
              <div className="flex items-center justify-between md:contents">
                <span className="text-sm text-gray-700 md:block">${fmt(unitPrice)}</span>

                {/* Quantity spinner */}
                <div className="flex items-center border border-gray-300 rounded overflow-hidden w-[72px]">
                  <span className="flex-1 text-center text-sm font-medium py-1.5 px-2">
                    {item.cartQuantity.toString().padStart(2, '0')}
                  </span>
                  <div className="flex flex-col border-l border-gray-300">
                    <button
                      onClick={() => updateQuantity(item.id, item.cartQuantity + 1)}
                      className="px-1.5 py-0.5 hover:bg-gray-100 transition-colors"
                    >
                      <ChevronUp size={12} />
                    </button>
                    <button
                      onClick={() => updateQuantity(item.id, item.cartQuantity - 1)}
                      className="px-1.5 py-0.5 hover:bg-gray-100 transition-colors border-t border-gray-200"
                    >
                      <ChevronDown size={12} />
                    </button>
                  </div>
                </div>

                {/* Subtotal */}
                <span className="text-sm font-bold">${fmt(lineTotal)}</span>

                {/* Удалить — красный круг с X */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="w-7 h-7 rounded-full bg-[#DB4444] flex items-center justify-center hover:bg-[#c23b3b] transition-colors flex-shrink-0"
                >
                  <X size={14} className="text-white" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Кнопки управления корзиной */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-6">
        <Link
          to="/"
          className="border border-gray-400 hover:border-black text-sm font-medium px-8 py-3 rounded-md transition-colors"
        >
          Return To Shop
        </Link>

        <div className="flex items-center gap-3">
          <button
            onClick={handleUpdateCart}
            className="flex items-center gap-2 border border-gray-400 hover:border-black text-sm font-medium px-6 py-3 rounded-md transition-colors"
          >
            <RefreshCw size={16} />
            <span className="hidden sm:inline">Update Cart</span>
          </button>
          <button
            onClick={clearCart}
            className="flex items-center gap-2 border border-[#DB4444] text-[#DB4444] hover:bg-[#DB4444] hover:text-white text-sm font-medium px-6 py-3 rounded-md transition-colors"
          >
            <Trash2 size={16} />
            <span className="hidden sm:inline">Remove all</span>
          </button>
        </div>
      </div>

      {/* Купон + Итого */}
      <div className="flex flex-col lg:flex-row gap-10 mt-10">
        {/* Промокод */}
        <div className="flex-1 flex items-start gap-3 h-fit">
          <input
            type="text"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
            placeholder="Coupon Code"
            className="flex-1 border border-gray-300 rounded-md px-4 py-3 text-sm outline-none focus:border-black transition-colors"
          />
          <button
            onClick={handleApplyCoupon}
            className="border border-[#DB4444] text-[#DB4444] hover:bg-[#DB4444] hover:text-white px-6 py-3 rounded-md text-sm font-medium transition-colors whitespace-nowrap"
          >
            Apply
          </button>
        </div>

        {/* Cart Total */}
        <div className="w-full lg:w-[400px] border border-gray-300 rounded-md p-6 flex flex-col gap-4">
          <h2 className="text-lg font-semibold">Cart Total</h2>

          <div className="flex justify-between text-sm py-3 border-b border-gray-200">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium">${fmt(subtotal)}</span>
          </div>

          {isDiscountApplied && (
            <div className="flex justify-between text-sm py-1 border-b border-gray-200">
              <span className="text-gray-600">Discount (5%):</span>
              <span className="text-green-600 font-medium">-${fmt(discountAmount)}</span>
            </div>
          )}

          <div className="flex justify-between text-sm py-3 border-b border-gray-200">
            <span className="text-gray-600">Shipping:</span>
            <span className="font-medium text-green-600">Free</span>
          </div>

          <div className="flex justify-between text-sm font-semibold pt-1 items-center">
            <span>Total:</span>
            <div className="relative flex items-center gap-3">
              {/* Старая цена при скидке */}
              <span
                className={`transition-all duration-500 ${
                  isDiscountApplied
                    ? 'opacity-100 text-gray-400 line-through text-sm -translate-x-0'
                    : 'opacity-0 absolute pointer-events-none'
                }`}
              >
                ${fmt(subtotal)}
              </span>
              {/* Актуальная цена */}
              <span className="text-base font-bold transition-all duration-500">
                ${fmt(total)}
              </span>
            </div>
          </div>

          <Link
            to="/checkout"
            className="w-full bg-[#DB4444] hover:bg-[#c23b3b] text-white py-4 rounded-md font-medium transition-colors mt-2 flex items-center justify-center"
          >
            Proceed to checkout
          </Link>
        </div>
      </div>
    </div>
  );
};
