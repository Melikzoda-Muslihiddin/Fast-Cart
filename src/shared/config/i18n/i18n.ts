import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Наш словарь
const resources = {
  en: {
    translation: {
      "header": {
        "nav": {
          "home": "Home",
          "contact": "Contact",
          "about": "About",
          "signup": "Sign Up"
        },
        "searchPlaceholder": "What are you looking for?",
        "userMenu": {
          "account": "Account",
          "orders": "My Order",
          "wishlist": "Wishlist",
          "logout": "Logout"
        }
      },
      "allProducts": {
        "title": "Explore Our Products",
        "filters": {
          "headings": {
            "category": "Category",
            "brands": "Brands",
            "features": "Features",
            "priceRange": "Price range",
            "condition": "Condition",
            "ratings": "Ratings"
          },
          "priceRange": {
            "min": "Min",
            "max": "Max",
            "apply": "Apply"
          },
          "condition": {
            "any": "Any",
            "refurbished": "Refurbished",
            "brandNew": "Brand new",
            "oldItems": "Old items"
          },
          "links": {
            "allProducts": "All products",
            "seeAll": "See all"
          }
        },
        "content": {
          "sort": {
            "label": "Sort by:",
            "popularity": "Popularity",
            "priceLowHigh": "Price Low-High",
            "priceHighLow": "Price High-Low"
          },
          "productCard": {
            "addToCart": "Add to Cart"
          },
          "pagination": {
            "previous": "Previous",
            "next": "Next"
          }
        }
      }
    }
  },
  ru: {
    translation: {
      "header": {
        "nav": {
          "home": "Главная",
          "contact": "Контакты",
          "about": "О нас",
          "signup": "Регистрация"
        },
        "searchPlaceholder": "Что вы ищете?",
        "userMenu": {
          "account": "Профиль",
          "orders": "Мои заказы",
          "wishlist": "Избранное",
          "logout": "Выйти"
        }
      },
      "allProducts": {
        "title": "Наши товары",
        "filters": {
          "headings": {
            "category": "Категория",
            "brands": "Бренды",
            "features": "Характеристики",
            "priceRange": "Цена",
            "condition": "Состояние",
            "ratings": "Рейтинг"
          },
          "priceRange": {
            "min": "Мин",
            "max": "Макс",
            "apply": "Применить"
          },
          "condition": {
            "any": "Любое",
            "refurbished": "Восстановленный",
            "brandNew": "Новый",
            "oldItems": "Б/у товары"
          },
          "links": {
            "allProducts": "Все товары",
            "seeAll": "Показать все"
          }
        },
        "content": {
          "sort": {
            "label": "Сортировать:",
            "popularity": "По популярности",
            "priceLowHigh": "Сначала дешевые",
            "priceHighLow": "Сначала дорогие"
          },
          "productCard": {
            "addToCart": "В корзину"
          },
          "pagination": {
            "previous": "Назад",
            "next": "Вперед"
          }
        }
      }
    }
  },
  tj: {
    translation: {
      "header": {
        "nav": {
          "home": "Асосӣ",
          "contact": "Тамос",
          "about": "Дар бораи мо",
          "signup": "Бақайдгирӣ"
        },
        "searchPlaceholder": "Шумо чиро меҷӯед?",
        "userMenu": {
          "account": "Профил",
          "orders": "Фармоишҳои ман",
          "wishlist": "Хоҳишҳо",
          "logout": "Баромад"
        }
      },
      "allProducts": {
        "title": "Маҳсулоти моро омӯзед",
        "filters": {
          "headings": {
            "category": "Категория",
            "brands": "Брендҳо",
            "features": "Хусусиятҳо",
            "priceRange": "Диапазони нарх",
            "condition": "Ҳолат",
            "ratings": "Рейтинг"
          },
          "priceRange": {
            "min": "Мин",
            "max": "Макс",
            "apply": "Истифода"
          },
          "condition": {
            "any": "Ҳама",
            "refurbished": "Барқароршуда",
            "brandNew": "Нав",
            "oldItems": "Куҳна"
          },
          "links": {
            "allProducts": "Ҳамаи маҳсулот",
            "seeAll": "Ҳамаро дидан"
          }
        },
        "content": {
          "sort": {
            "label": "Тартиб додан:",
            "popularity": "Маъруфият",
            "priceLowHigh": "Арзон ба гарон",
            "priceHighLow": "Гарон ба арзон"
          },
          "productCard": {
            "addToCart": "Ба сабад"
          },
          "pagination": {
            "previous": "Қаблӣ",
            "next": "Баъдӣ"
          }
        }
      }
    }
  }
};

i18n
  .use(initReactI18next) // Передаем инстанс i18n в react-i18next
  .init({
    resources,
    lng: "en", // Язык по умолчанию
    fallbackLng: "en", // Если перевода нет, использовать английский
    interpolation: {
      escapeValue: false // React сам защищает от XSS, поэтому отключаем
    }
  });

export default i18n;