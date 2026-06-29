import { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const IMAGE_BASE_URL = 'https://store-api.softclub.tj/images/';

interface ICategory {
  id: number;
  categoryName: string;
  categoryImage: string;
}

export const BrowseByCategorySection = () => {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  /*
    Запрос к API за списком категорий при монтировании компонента.
    Извлекаем массив из data.data и записываем его в локальный стейт.
  */
  useEffect(() => {
    const fetchCategories = async () => {
      setIsLoading(true);
      try {
        const response = await axios.get('https://store-api.softclub.tj/Category/get-categories');
        if (response.data?.data) {
          setCategories(response.data.data);
        }
      } catch (error) {
        console.error('Failed to load categories:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <section className="max-w-[1250px] mx-auto px-4 lg:px-8 mb-20 font-poppins">
      {/* Заголовок */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-5 h-10 bg-[#DB4444] rounded-sm" />
        <span className="text-[#DB4444] font-semibold text-base">Categories</span>
      </div>

      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl md:text-4xl font-semibold tracking-wide">Browse By Category</h2>
        <div className="flex items-center gap-2">
          <button
            ref={prevRef}
            className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            ref={nextRef}
            className="w-11 h-11 rounded-full bg-[#F5F5F5] flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="py-10 text-center text-gray-500">Loading categories...</div>
      ) : (
        <Swiper
          modules={[Navigation]}
          spaceBetween={16}
          slidesPerView={2}
          breakpoints={{
            640: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1024: { slidesPerView: 6 },
          }}
          onBeforeInit={(swiper) => {
            // @ts-ignore
            swiper.params.navigation.prevEl = prevRef.current;
            // @ts-ignore
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          className="w-full"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              {/*
                Оборачиваем карточку в Link, передавая categoryId через query-параметр.
                AllProductsPage читает этот параметр при монтировании и сразу применяет фильтр.
              */}
              <Link
                to={`/products?categoryId=${category.id}`}
                className="group flex flex-col items-center justify-center gap-4 border border-gray-200 rounded-md py-8 px-4 cursor-pointer hover:bg-[#DB4444] transition-colors duration-300 h-[150px]"
              >
                <img
                  src={`${IMAGE_BASE_URL}${category.categoryImage}`}
                  alt={category.categoryName}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/images/placeholder.png'; }}
                  className="w-14 h-14 object-contain group-hover:brightness-0 group-hover:invert transition-all duration-300"
                />
                <span className="text-sm font-medium text-center group-hover:text-white transition-colors duration-300">
                  {category.categoryName}
                </span>
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <div className="w-full border-b border-gray-200 mt-14" />
    </section>
  );
};
