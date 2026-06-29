import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProductCard, type IProduct } from '../../shared/components/ProductCard';

interface ICategory {
  id: number;
  categoryName: string;
}

interface IBrand {
  id: number;
  brandName: string;
}

const Accordion = ({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full font-medium text-black"
      >
        {title}
        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {isOpen && <div className="mt-4 space-y-3">{children}</div>}
    </div>
  );
};

const AllProductsPage: React.FC = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';

  /*
    Читаем categoryId прямо из URL-параметра (?categoryId=5).
    parseInt вернёт NaN если параметра нет — в этом случае используем null.
    Так при переходе с HomePage (/products?categoryId=5) фильтр применяется немедленно.
  */
  const urlCategoryId = parseInt(searchParams.get('categoryId') || '', 10);
  const initialCategoryId = isNaN(urlCategoryId) ? null : urlCategoryId;

  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);

  /*
    Инициализируем selectedCategoryId из URL если он там есть.
    Это нужно для случая когда юзер пришёл с HomePage по ссылке /products?categoryId=5.
  */
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(initialCategoryId);
  const [selectedBrandIds, setSelectedBrandIds] = useState<Set<number>>(new Set());
  const [priceRange, setPriceRange] = useState({ min: 0, max: 999999 });
  const [minInput, setMinInput] = useState('0');
  const [maxInput, setMaxInput] = useState('999999');

  // Данные для фильтров из API
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [brands, setBrands] = useState<IBrand[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [brandsLoading, setBrandsLoading] = useState(false);

  /*
    Загрузка категорий с сервера.
    Endpoint: GET /Category/get-categories — параметры не нужны, возвращает весь список.
  */
  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true);
      try {
        const response = await axios.get('https://store-api.softclub.tj/Category/get-categories');
        setCategories(response.data?.data ?? []);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, []);

  /*
    Синхронизируем selectedCategoryId при каждом изменении URL-параметра.
    Это нужно для работы кнопок "назад/вперёд" браузера:
    при возврате с /products?categoryId=5 на /products фильтр сбросится сам.
  */
  useEffect(() => {
    const id = parseInt(searchParams.get('categoryId') || '', 10);
    setSelectedCategoryId(isNaN(id) ? null : id);
    setPage(1);
  }, [searchParams]);

  /*
    Загрузка брендов с сервера.
    Endpoint: GET /Brand/get-brands — принимает PageSize для получения всего списка.
  */
  useEffect(() => {
    const fetchBrands = async () => {
      setBrandsLoading(true);
      try {
        const response = await axios.get('https://store-api.softclub.tj/Brand/get-brands', {
          params: { PageSize: 100 },
        });
        // API возвращает список в data.data или data.data.brands — пробуем оба варианта
        const data = response.data?.data;
        if (Array.isArray(data)) {
          setBrands(data);
        } else if (Array.isArray(data?.brands)) {
          setBrands(data.brands);
        }
      } catch (error) {
        console.error('Failed to fetch brands:', error);
      } finally {
        setBrandsLoading(false);
      }
    };
    fetchBrands();
  }, []);

  /*
    Запрос списка товаров.
    Используем точные PascalCase-имена параметров из Swagger:
      ProductName, CategoryId, BrandId, MinPrice, MaxPrice, PageNumber, PageSize.
    BrandId — API принимает один id. Если выбрано несколько брендов, берём первый
    (ограничение серверного API, которое не поддерживает массив brandId).
    Если фильтр не выбран — параметр не передаём совсем.
  */
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        const params: Record<string, string | number> = {
          PageNumber: page,
          PageSize: 12,
          MinPrice: priceRange.min,
          MaxPrice: priceRange.max,
        };

        if (searchQuery) {
          params.ProductName = searchQuery;
        }

        if (selectedCategoryId !== null) {
          params.CategoryId = selectedCategoryId;
        }

        // Передаём первый выбранный бренд (API не поддерживает массив)
        const brandIdsArray = Array.from(selectedBrandIds);
        if (brandIdsArray.length > 0) {
          params.BrandId = brandIdsArray[0];
        }

        const response = await axios.get('https://store-api.softclub.tj/Product/get-products', {
          params,
          headers,
        });

        let fetched: IProduct[] = [];
        if (Array.isArray(response.data)) {
          fetched = response.data;
        } else if (Array.isArray(response.data?.data?.products)) {
          fetched = response.data.data.products;
        } else if (Array.isArray(response.data?.products)) {
          fetched = response.data.products;
        } else if (Array.isArray(response.data?.data)) {
          fetched = response.data.data;
        }

        setProducts(fetched);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, priceRange, searchQuery, selectedCategoryId, selectedBrandIds]);

  /*
    Смена категории: сбрасываем страницу на 1.
    Если передан null — "Все категории" (параметр CategoryId не будет отправлен).
  */
  const handleCategoryChange = (id: number | null) => {
    setSelectedCategoryId(id);
    setPage(1);
  };

  /*
    Переключение бренда в мультивыборе.
    Используем Set чтобы хранить набор выбранных id.
    При изменении — сбрасываем страницу на 1.
  */
  const handleBrandToggle = (id: number) => {
    setSelectedBrandIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    setPage(1);
  };

  const handleApplyPrice = () => {
    setPriceRange({
      min: Number(minInput) || 0,
      max: Number(maxInput) || 999999,
    });
    setPage(1);
  };

  /*
    Сброс всех фильтров в начальное состояние.
  */
  const handleResetFilters = () => {
    setSelectedCategoryId(null);
    setSelectedBrandIds(new Set());
    setPriceRange({ min: 0, max: 999999 });
    setMinInput('0');
    setMaxInput('999999');
    setPage(1);
  };

  const hasActiveFilters =
    selectedCategoryId !== null ||
    selectedBrandIds.size > 0 ||
    priceRange.min > 0 ||
    priceRange.max < 999999;

  return (
    <div className="max-w-[1250px] mx-auto px-4 py-10 font-poppins min-h-screen">
      {/* Breadcrumbs */}
      <div className="text-sm text-gray-500 mb-10">
        Home <span className="mx-2">/</span>
        <span className="text-black font-medium">{t('allProducts.title')}</span>
        {selectedCategoryId !== null && (
          <>
            <span className="mx-2">/</span>
            <span className="text-black font-medium">
              {categories.find((c) => c.id === selectedCategoryId)?.categoryName}
            </span>
          </>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* ─── Sidebar ─── */}
        <aside className="w-full lg:w-[250px] flex-shrink-0">

          {/* Кнопка сброса — появляется только когда есть активный фильтр */}
          {hasActiveFilters && (
            <button
              onClick={handleResetFilters}
              className="w-full mb-4 text-sm text-[#DB4444] border border-[#DB4444] rounded py-2 hover:bg-[#DB4444] hover:text-white transition-colors"
            >
              Reset all filters
            </button>
          )}

          {/* ─── Категории ─── */}
          <Accordion title={t('allProducts.filters.headings.category')}>
            {categoriesLoading ? (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-[#DB4444] rounded-full animate-spin" />
                Loading...
              </div>
            ) : (
              <>
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    className="accent-[#DB4444]"
                    checked={selectedCategoryId === null}
                    onChange={() => handleCategoryChange(null)}
                  />
                  <span
                    className={`text-sm transition-colors ${
                      selectedCategoryId === null
                        ? 'text-[#DB4444] font-medium'
                        : 'text-gray-600 group-hover:text-black'
                    }`}
                  >
                    {t('allProducts.filters.links.allProducts')}
                  </span>
                </label>

                {categories.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="category"
                      className="accent-[#DB4444]"
                      checked={selectedCategoryId === cat.id}
                      onChange={() => handleCategoryChange(cat.id)}
                    />
                    <span
                      className={`text-sm transition-colors ${
                        selectedCategoryId === cat.id
                          ? 'text-[#DB4444] font-medium'
                          : 'text-gray-600 group-hover:text-black'
                      }`}
                    >
                      {cat.categoryName}
                    </span>
                  </label>
                ))}
              </>
            )}
          </Accordion>

          {/* ─── Бренды ─── */}
          <Accordion title={t('allProducts.filters.headings.brands')}>
            {brandsLoading ? (
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <div className="w-4 h-4 border-2 border-gray-300 border-t-[#DB4444] rounded-full animate-spin" />
                Loading...
              </div>
            ) : (
              brands.map((brand) => (
                <label key={brand.id} className="flex items-center gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="accent-[#DB4444] rounded"
                    checked={selectedBrandIds.has(brand.id)}
                    onChange={() => handleBrandToggle(brand.id)}
                  />
                  <span
                    className={`text-sm transition-colors ${
                      selectedBrandIds.has(brand.id)
                        ? 'text-[#DB4444] font-medium'
                        : 'text-gray-600 group-hover:text-black'
                    }`}
                  >
                    {brand.brandName}
                  </span>
                </label>
              ))
            )}
          </Accordion>

          {/* ─── Цена ─── */}
          <Accordion title={t('allProducts.filters.headings.priceRange')}>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-500 mb-1">
                  {t('allProducts.filters.priceRange.min')}
                </span>
                <input
                  type="number"
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-[#DB4444]"
                />
              </div>
              <span className="mt-5">-</span>
              <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-500 mb-1">
                  {t('allProducts.filters.priceRange.max')}
                </span>
                <input
                  type="number"
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-[#DB4444]"
                />
              </div>
            </div>
            <button
              onClick={handleApplyPrice}
              className="w-full border border-[#DB4444] text-[#DB4444] py-2 rounded hover:bg-[#DB4444] hover:text-white transition-colors"
            >
              {t('allProducts.filters.priceRange.apply')}
            </button>
          </Accordion>

          {/* ─── Рейтинг ─── */}
          <Accordion title={t('allProducts.filters.headings.ratings')}>
            {[5, 4, 3, 2, 1].map((stars) => (
              <label key={stars} className="flex items-center gap-3 text-gray-600 cursor-pointer">
                <input type="checkbox" className="accent-[#DB4444] rounded" />
                <div className="flex text-[#FFAD33]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < stars ? 'currentColor' : 'none'}
                      strokeWidth={i < stars ? 0 : 2}
                      className={i >= stars ? 'text-gray-300' : ''}
                    />
                  ))}
                </div>
              </label>
            ))}
          </Accordion>
        </aside>

        {/* ─── Основной контент ─── */}
        <main className="flex-1">
          <div className="flex justify-between items-center mb-8 flex-wrap gap-3">
            <h1 className="text-xl font-medium">
              {selectedCategoryId !== null
                ? categories.find((c) => c.id === selectedCategoryId)?.categoryName
                : searchQuery
                ? `Results for "${searchQuery}"`
                : 'All Products'}{' '}
              <span className="text-gray-400 font-normal text-base">({products.length})</span>
            </h1>
          </div>

          {/* Активные фильтры — теги */}
          {hasActiveFilters && (
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCategoryId !== null && (
                <span
                  onClick={() => handleCategoryChange(null)}
                  className="flex items-center gap-1 bg-[#DB4444]/10 text-[#DB4444] text-xs px-3 py-1.5 rounded-full cursor-pointer hover:bg-[#DB4444]/20 transition-colors"
                >
                  {categories.find((c) => c.id === selectedCategoryId)?.categoryName}
                  <span className="ml-1">×</span>
                </span>
              )}
              {Array.from(selectedBrandIds).map((id) => (
                <span
                  key={id}
                  onClick={() => handleBrandToggle(id)}
                  className="flex items-center gap-1 bg-[#DB4444]/10 text-[#DB4444] text-xs px-3 py-1.5 rounded-full cursor-pointer hover:bg-[#DB4444]/20 transition-colors"
                >
                  {brands.find((b) => b.id === id)?.brandName}
                  <span className="ml-1">×</span>
                </span>
              ))}
              {(priceRange.min > 0 || priceRange.max < 999999) && (
                <span className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full">
                  ${priceRange.min} – ${priceRange.max}
                </span>
              )}
            </div>
          )}

          {/* Сетка товаров */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-[#DB4444] rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.length > 0 ? (
                products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-gray-500">
                  No products found.
                </div>
              )}
            </div>
          )}

          {/* Пагинация */}
          <div className="flex justify-center items-center gap-4 mt-16 mb-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('allProducts.content.pagination.previous')}
            </button>
            <span className="px-4 py-2 bg-[#DB4444] text-white rounded">{page}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={products.length === 0 || products.length < 12}
              className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('allProducts.content.pagination.next')}
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AllProductsPage;
