import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ProductCard, type IProduct } from '../../../shared/components/ProductCard';

export const BestSellingSection = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  /*
    Запрос к API за продуктами при монтировании компонента.
    Из массива берём только первые 4 товара через .slice(0, 4),
    без сортировки и spread-операторов.
  */
  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get('https://store-api.softclub.tj/Product/get-products');
        if (response.data?.data?.products) {
          setProducts(response.data.data.products.slice(0, 4));
        }
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="max-w-[1250px] mx-auto px-4 lg:px-8 mb-20 font-poppins">
      {/* Заголовок */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-[#DB4444] rounded-sm" />
        <span className="text-[#DB4444] font-semibold text-base">This Month</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-wide">Best Selling Products</h2>
        <Link
          to="/products"
          className="bg-[#DB4444] hover:bg-[#c23b3b] text-white px-10 py-3.5 rounded-md font-medium transition-colors self-start sm:self-auto"
        >
          View All
        </Link>
      </div>

      {isLoading ? (
        <div className="py-10 text-center text-gray-500">Loading products...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="w-full border-b border-gray-200 mt-14" />
    </section>
  );
};
