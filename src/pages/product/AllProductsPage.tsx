import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, ChevronUp, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ProductCard, type IProduct } from '../../shared/components/ProductCard';

const Accordion = ({ title, children, defaultOpen = true }: { title: string, children: React.ReactNode, defaultOpen?: boolean }) => {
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

  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState('popularity');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 999999 });
  const [minInput, setMinInput] = useState('0');
  const [maxInput, setMaxInput] = useState('999999');

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const headers = token ? { Authorization: `Bearer ${token}` } : {};
        
        const response = await axios.get('https://store-api.softclub.tj/Product/get-products', {
          params: {
            pageNumber: page,
            pageSize: 12,
            sortBy: sort,
            searchQuery: searchQuery,
            minPrice: priceRange.min,
            maxPrice: priceRange.max,
          },
          headers
        });
        
        let fetchedProducts = [];
        if (Array.isArray(response.data)) {
          fetchedProducts = response.data;
        } else if (Array.isArray(response.data?.data?.products)) {
          fetchedProducts = response.data.data.products;
        } else if (Array.isArray(response.data?.products)) {
          fetchedProducts = response.data.products;
        } else if (Array.isArray(response.data?.data)) {
          fetchedProducts = response.data.data;
        }
        
        setProducts(fetchedProducts);
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [page, sort, priceRange, searchQuery]);

  const handleApplyPrice = () => {
    setPriceRange({ min: Number(minInput) || 0, max: Number(maxInput) || 999999 });
    setPage(1); // Reset to first page on filter
  };

  return (
    <div className="max-w-[1250px] mx-auto px-4 py-10 font-poppins min-h-screen">
      {/* Breadcrumbs */}
      <div className="text-sm text-gray-500 mb-10">
        Home <span className="mx-2">/</span> <span className="text-black font-medium">{t('allProducts.title')}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-[250px] flex-shrink-0">
          <Accordion title={t('allProducts.filters.headings.category')}>
            {['All products', 'Electronics', 'Home & Lifestyle', 'Medicine', 'Sports & Outdoor'].map(cat => (
              <label key={cat} className="flex items-center gap-3 text-gray-600 cursor-pointer">
                <input type="radio" name="category" className="accent-[#DB4444]" defaultChecked={cat === 'All products'} />
                <span className={cat === 'All products' ? 'text-[#DB4444]' : ''}>
                  {cat === 'All products' ? t('allProducts.filters.links.allProducts') : cat}
                </span>
              </label>
            ))}
          </Accordion>

          <Accordion title={t('allProducts.filters.headings.brands')}>
            {['Samsung', 'Apple', 'Huawei', 'Pocco', 'Lenovo'].map(brand => (
              <label key={brand} className="flex items-center gap-3 text-gray-600 cursor-pointer">
                <input type="checkbox" className="accent-[#DB4444] rounded" />
                <span>{brand}</span>
              </label>
            ))}
          </Accordion>

          <Accordion title={t('allProducts.filters.headings.features')}>
            {['Metallic', 'Plastic cover', '8GB Ram', 'Super power', 'Large Memory'].map(feat => (
              <label key={feat} className="flex items-center gap-3 text-gray-600 cursor-pointer">
                <input type="checkbox" className="accent-[#DB4444] rounded" />
                <span>{feat}</span>
              </label>
            ))}
          </Accordion>

          <Accordion title={t('allProducts.filters.headings.priceRange')}>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-500 mb-1">{t('allProducts.filters.priceRange.min')}</span>
                <input 
                  type="number" 
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-[#DB4444]" 
                />
              </div>
              <span className="mt-5">-</span>
              <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-500 mb-1">{t('allProducts.filters.priceRange.max')}</span>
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

          <Accordion title={t('allProducts.filters.headings.condition')}>
            {[
              { key: 'any', label: t('allProducts.filters.condition.any') },
              { key: 'refurbished', label: t('allProducts.filters.condition.refurbished') },
              { key: 'brandNew', label: t('allProducts.filters.condition.brandNew') },
              { key: 'oldItems', label: t('allProducts.filters.condition.oldItems') }
            ].map(cond => (
              <label key={cond.key} className="flex items-center gap-3 text-gray-600 cursor-pointer">
                <input type="radio" name="condition" className="accent-[#DB4444]" defaultChecked={cond.key === 'any'} />
                <span>{cond.label}</span>
              </label>
            ))}
          </Accordion>

          <Accordion title={t('allProducts.filters.headings.ratings')}>
            {[5, 4, 3, 2, 1].map(stars => (
              <label key={stars} className="flex items-center gap-3 text-gray-600 cursor-pointer">
                <input type="checkbox" className="accent-[#DB4444] rounded" />
                <div className="flex text-[#FFAD33]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill={i < stars ? "currentColor" : "none"} strokeWidth={i < stars ? 0 : 2} className={i >= stars ? 'text-gray-300' : ''} />
                  ))}
                </div>
              </label>
            ))}
          </Accordion>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {/* Top Bar */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-xl font-medium">Products ({products.length})</h1>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">{t('allProducts.content.sort.label')}</span>
              <select 
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                className="border border-gray-300 rounded p-2 text-sm outline-none focus:border-[#DB4444] cursor-pointer"
              >
                <option value="popularity">{t('allProducts.content.sort.popularity')}</option>
                <option value="price_asc">{t('allProducts.content.sort.priceLowHigh')}</option>
                <option value="price_desc">{t('allProducts.content.sort.priceHighLow')}</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="w-10 h-10 border-4 border-gray-200 border-t-[#DB4444] rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {products.length > 0 ? (
                products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))
              ) : (
                <div className="col-span-full text-center py-20 text-gray-500">
                  No products found.
                </div>
              )}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center items-center gap-4 mt-16 mb-8">
            <button 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 border rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('allProducts.content.pagination.previous')}
            </button>
            <span className="px-4 py-2 bg-[#DB4444] text-white rounded">{page}</span>
            <button 
              onClick={() => setPage(p => p + 1)}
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
