import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Footer = () => {
  /*
    Используем CSS Grid для футера:
    - grid-cols-1 для мобильных устройств (колонки выстраиваются вертикально)
    - md:grid-cols-3 lg:grid-cols-5 для планшетов и десктопов (распределение на несколько колонок)
    - gap-8 и gap-y-10 для отступов между элементами сетки
    Темная тема футера используется для контраста по всем канонам e-commerce
  */
  return (
    <footer className="bg-black text-white pt-16 pb-6">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Основная сетка футера */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 mb-16">
          
          {/* Колонка 1: Подписка / Логотип */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold tracking-wider mb-6">Exclusive</h3>
            <p className="text-lg font-medium">Subscribe</p>
            <p className="text-sm text-gray-300">Get 10% off your first order</p>
            
            {/* Поле для ввода Email */}
            <div className="relative mt-4 max-w-[250px]">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-black border border-white rounded py-2.5 pl-4 pr-10 text-sm outline-none focus:border-gray-400 transition-colors placeholder:text-gray-500"
              />
              <button 
                type="button" 
                className="absolute right-3 top-1/2 -translate-y-1/2 hover:text-gray-300 transition-colors"
                aria-label="Subscribe"
              >
                <Send size={20} />
              </button>
            </div>
          </div>

          {/* Колонка 2: Поддержка */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium mb-6">Support</h3>
            <p className="text-sm text-gray-300 max-w-[200px] leading-relaxed">
              111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.
            </p>
            <p className="text-sm text-gray-300 hover:text-white transition-colors cursor-pointer">
              exclusive@gmail.com
            </p>
            <p className="text-sm text-gray-300">
              +88015-88888-9999
            </p>
          </div>

          {/* Колонка 3: Аккаунт */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium mb-6">Account</h3>
            <ul className="space-y-3">
              <li><Link to="/account" className="text-sm text-gray-300 hover:text-white transition-colors">My Account</Link></li>
              <li><Link to="/login" className="text-sm text-gray-300 hover:text-white transition-colors">Login / Register</Link></li>
              <li><Link to="/cart" className="text-sm text-gray-300 hover:text-white transition-colors">Cart</Link></li>
              <li><Link to="/wishlist" className="text-sm text-gray-300 hover:text-white transition-colors">Wishlist</Link></li>
              <li><Link to="/shop" className="text-sm text-gray-300 hover:text-white transition-colors">Shop</Link></li>
            </ul>
          </div>

          {/* Колонка 4: Быстрые ссылки */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium mb-6">Quick Link</h3>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-sm text-gray-300 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm text-gray-300 hover:text-white transition-colors">Terms Of Use</Link></li>
              <li><Link to="/faq" className="text-sm text-gray-300 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Колонка 5: Социальные сети (Адаптация под макет) */}
          <div className="space-y-4">
            <h3 className="text-lg font-medium mb-6">Social</h3>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-300 hover:text-white transition-colors" aria-label="Facebook">
                <FacebookIcon size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" aria-label="Twitter">
                <TwitterIcon size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" aria-label="Instagram">
                <InstagramIcon size={24} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors" aria-label="LinkedIn">
                <LinkedinIcon size={24} />
              </a>
            </div>
          </div>

        </div>

        {/* Копирайт */}
        <div className="border-t border-gray-800 pt-6 mt-12 flex items-center justify-center">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            <span className="text-lg">&copy;</span> Copyright Rimel 2022. All right reserved
          </p>
        </div>
        
      </div>
    </footer>
  );
};
