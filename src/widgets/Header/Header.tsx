import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingCart, User, Menu, X, ChevronDown, LogIn, ShoppingBag, LogOut } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '../../shared/store/useAuthStore';
import { useCartStore } from '../../shared/store/useCartStore';

export const Header = () => {
  const {t, i18n } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLang, setActiveLang] = useState(i18n.language || 'en');
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);
  const userDropdownRef = useRef<HTMLDivElement>(null);

  /*
    Извлекаем стейт авторизации и actions из Zustand store.
    Используется для условного рендеринга правой панели навигации (иконки юзера/логина).
  */
  const { isAuthenticated, logout } = useAuthStore();
  
  /*
    cartItemCount — суммарное количество единиц товара во всех позициях корзины.
    
  */
  const cartItemCount = useCartStore((state) =>
    state.cartItems.reduce((sum, item) => sum + (item.cartQuantity || 0), 0)
  );
  
  const navigate = useNavigate();

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'tj', label: 'Тоҷикӣ' },
    { code: 'ru', label: 'Русский' }
  ];

  /*
    Обновляем локальный стейт если язык изменился извне.
  */
  useEffect(() => {
    setActiveLang(i18n.language);
  }, [i18n.language]);

  /*
    Функция смены языка.
    Вызывает i18n.changeLanguage для глобального обновления текстов в приложении.
  */
  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    setIsLangDropdownOpen(false);
  };

  /*
    Промежуточный обработчик для защищенных роутов.
    Если пользователь не авторизован, при клике на иконку (Wishlist/Cart)
    предотвращаем стандартный переход и редиректим на страницу логина.
  */
  const handleProtectedAction = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate(path);
    }
  };

  /*
    Обработчик выхода из аккаунта.
    Вызываем метод logout из стора и закрываем дропдаун.
  */
  const handleLogout = () => {
    logout();
    setIsUserDropdownOpen(false);
  };

  /*
    Обработчик поиска: при нажатии Enter или клике на иконку поиска
    переходим на страницу /products с передачей search-параметра через URL.
    Если строка пустая — переходим без фильтра.
  */
  const handleSearch = () => {
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/products?search=${encodeURIComponent(trimmed)}` : '/products');
    setSearchQuery('');
    setIsMobileMenuOpen(false);
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  /*
    Закрываем дропдауны при клике за их пределами.
    Слушаем событие 'mousedown' на весь document — если клик был вне ref-элемента,
    закрываем соответствующий дропдаун.
  */
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setIsLangDropdownOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-1 flex items-center justify-between mt-2 mb-2">
        
        <div className="flex items-center gap-4">
          <button 
            className="lg:hidden p-1 text-gray-700 hover:text-black transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <Link to="/">
            <img src="/images/Logo.png" alt="" />
          </Link>
        </div>

        <nav className="hidden lg:flex items-center gap-12">
          <Link to="/" className="text-sm font-medium hover:underline underline-offset-4 decoration-2">{t('header.nav.home')}</Link>
          <Link to="/contact" className="text-sm font-medium hover:underline underline-offset-4 decoration-2">{t('header.nav.contact')}</Link>
          <Link to="/about" className="text-sm font-medium hover:underline underline-offset-4 decoration-2">{t('header.nav.about')}</Link>
          <Link to="/signup" className="text-sm font-medium hover:underline underline-offset-4 decoration-2">{t('header.nav.signup')}</Link>
        </nav>

        <div className="flex items-center gap-4 sm:gap-6">
          <div className="hidden sm:flex relative items-center bg-[#F5F5F5] rounded-md px-3 py-2 w-64 text-sm">
            <input 
              type="text" 
              placeholder={t('header.searchPlaceholder')} 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              className="bg-transparent outline-none w-full placeholder:text-gray-500"
            />
            <Search
              size={20}
              className="text-gray-800 ml-2 cursor-pointer hover:text-[#DB4444] transition-colors"
              onClick={handleSearch}
            />
          </div>

          <div className="flex items-center gap-4">
            <Link to="/wishlist" onClick={(e) => handleProtectedAction(e, '/wishlist')} className="hover:text-red-500 transition-colors">
              <Heart size={24} className="text-gray-800" />
            </Link>
            
            <Link to="/cart" onClick={(e) => handleProtectedAction(e, '/cart')} className="relative hover:text-red-500 transition-colors">
              <ShoppingCart size={24} className="text-gray-800" />
              {isAuthenticated && cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartItemCount > 9 ? '9+' : cartItemCount}
                </span>
              )}
            </Link>
            
            {isAuthenticated ? (
              <div className="relative" ref={userDropdownRef}>
                <button 
                  onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                  className={`flex items-center justify-center p-1 rounded-full transition-colors ${isUserDropdownOpen ? 'bg-red-500 text-white' : 'hover:bg-gray-100 text-gray-800'}`}
                >
                  <User size={24} />
                </button>

                {isUserDropdownOpen && (
                   <div className="absolute right-0 mt-3 w-56 bg-neutral-900 text-white border border-neutral-800 rounded-md shadow-2xl overflow-hidden z-50">
                    <Link to="/account" onClick={() => setIsUserDropdownOpen(false)} className="flex items-center gap-4 px-5 py-3.5 hover:bg-neutral-800 transition-colors">
                      <User size={20} /> <span className="text-sm">{t('header.userMenu.account')}</span>
                    </Link>
                    <Link to="/orders" onClick={() => setIsUserDropdownOpen(false)} className="flex items-center gap-4 px-5 py-3.5 hover:bg-neutral-800 transition-colors">
                      <ShoppingBag size={20} /> <span className="text-sm">{t('header.userMenu.orders')}</span>
                    </Link>
                    <Link to="/wishlist" onClick={() => setIsUserDropdownOpen(false)} className="flex items-center gap-4 px-5 py-3.5 hover:bg-neutral-800 transition-colors">
                      <Heart size={20} /> <span className="text-sm">{t('header.userMenu.wishlist')}</span>
                    </Link>
                    <button onClick={handleLogout} className="w-full flex items-center gap-4 px-5 py-3.5 hover:bg-neutral-800 transition-colors text-left">
                      <LogOut size={20} /> <span className="text-sm">{t('header.userMenu.logout')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="hover:text-red-500 transition-colors p-1">
                <LogIn size={24} className="text-gray-800" />
              </Link>
            )}

            <div className="relative" ref={langDropdownRef}>
              <button 
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-1 text-sm font-medium py-1 px-2 hover:bg-gray-100 rounded"
              >
                {activeLang.toUpperCase()}
                <ChevronDown size={16} />
              </button>

              {isLangDropdownOpen && (
                <div className="absolute right-0 mt-2 w-24 bg-white border border-gray-200 shadow-lg rounded-md overflow-hidden z-50">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => handleLanguageChange(lang.code)}
                    >
                      {lang.code.toUpperCase()}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200">
          <nav className="flex flex-col px-4 py-4 space-y-4">
            <div className="flex relative items-center bg-[#F5F5F5] rounded-md px-3 py-2 w-full text-sm">
              <input 
                type="text" 
                placeholder={t('header.searchPlaceholder')} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                className="bg-transparent outline-none w-full placeholder:text-gray-500"
              />
              <Search
                size={20}
                className="text-gray-800 ml-2 cursor-pointer hover:text-[#DB4444] transition-colors"
                onClick={handleSearch}
              />
            </div>
            <Link to="/" className="text-lg font-medium">{t('header.nav.home')}</Link>
            <Link to="/contact" className="text-lg font-medium">{t('header.nav.contact')}</Link>
            <Link to="/about" className="text-lg font-medium">{t('header.nav.about')}</Link>
            <Link to="/signup" className="text-lg font-medium">{t('header.nav.signup')}</Link>
            {isAuthenticated ? (
              <button onClick={handleLogout} className="text-lg font-medium flex items-center gap-2 text-red-500">
                <LogOut size={20} /> {t('header.userMenu.logout')}
              </button>
            ) : (
              <Link to="/login" className="text-lg font-medium flex items-center gap-2">
                <LogIn size={20} /> Log In
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
