import React from "react";
import { 
  Store, 
  CircleDollarSign, 
  ShoppingBag, 
  BadgeDollarSign 
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";

// Импорт стилей Swiper
import "swiper/css";
import "swiper/css/pagination";

// Кастомные SVG-иконки соцсетей (так как в текущей версии lucide-react они могут отсутствовать)
interface IconProps {
  size?: number;
  className?: string;
}

const TwitterIcon = ({ size = 20, className }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const InstagramIcon = ({ size = 20, className }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 20, className }: IconProps) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

/**
 * Описание данных для секции статистики
 */
const stats = [
  {
    id: 1,
    icon: Store,
    value: "10.5k",
    label: "Sallers active our site",
  },
  {
    id: 2,
    icon: CircleDollarSign,
    value: "33k",
    label: "Monthly Product Sale",
  },
  {
    id: 3,
    icon: ShoppingBag,
    value: "45.5k",
    label: "Customer active in our site",
  },
  {
    id: 4,
    icon: BadgeDollarSign,
    value: "25k",
    label: "Anual gross sale in our site",
  },
];

/**
 * Массив данных для команды (10-12 человек по ТЗ)
 */
const teamMembers = [
  {
    id: 1,
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: "/images/team-1.webp",
  },
  {
    id: 3,
    name: "Will Smith",
    role: "Product Designer",
    image: "/images/team-3.webp",
  },
  {
    id: 4,
    name: "Robert Downey Jr.",
    role: "Marketing Manager",
    image: "/images/team-4.webp",
  },
  {
    id: 6,
    name: "Chris Evans",
    role: "Support Specialist",
    image: "/images/tem-5.webp",
  },
  {
    id: 8,
    name: "Brad Pitt",
    role: "Operations Manager",
    image: "/images/team-1.webp",
  },
  {
    id: 10,
    name: "Leonardo DiCaprio",
    role: "Financial Advisor",
    image: "/images/team-3.webp",
  },
];

/**
 * Описание преимуществ сервиса
 */
const features = [
  {
    icon: "/images/currect.png",
    title: "FREE AND FAST DELIVERY",
    desc: "Free delivery for all orders over $140",
  },
  {
    icon: "/images/Services.png",
    title: "24/7 CUSTOMER SERVICE",
    desc: "Friendly 24/7 customer support",
  },
  {
    icon: "/images/call.png",
    title: "MONEY BACK GUARANTEE",
    desc: "We reurn money within 30 days",
  },
];

const AboutPage: React.FC = () => {
  return (
    <main className="max-w-[1250px] mx-auto px-4 py-10 font-poppins overflow-hidden">
      {/* Хлебные крошки */}
      <nav className="mb-10 text-sm">
        <span className="text-gray-400">Home</span>
        <span className="mx-2">/</span>
        <span className="font-semibold text-black">About</span>
      </nav>

      {/* Секция 1: Наша история (Hero) */}
      <section className="flex flex-col lg:flex-row items-center gap-10 lg:gap-20 mb-20">
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold mb-8">Our Story</h1>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Launced in 2015, Exclusive is South Asia's premier online shopping
              makterplace with an active presence in Bangladesh. Supported by
              wide range of tailored marketing, data and service solutions,
              Exclusive has 10,500 sallers and 300 brands and serves 3 millions
              customers across the region.
            </p>
            <p>
              Exclusive has more than 1 Million products to offer, growing at a
              very fast. Exclusive offers a diverse assortment in categories
              ranging from consumer.
            </p>
          </div>
        </div>
        <div className="flex-1 w-full">
          <img
            src="/images/image.png"
            alt="Our Story"
            className="w-full h-auto rounded-sm object-cover"
          />
        </div>
      </section>

      {/* Секция 2: Сетка статистики */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        {stats.map((item) => (
          <div
            key={item.id}
            className="group flex flex-col items-center justify-center p-8 border border-gray-300 rounded-md bg-white transition-all duration-300 hover:bg-[#DB4444] hover:border-[#DB4444] hover:shadow-lg"
          >
            {/* Контейнер для иконки с эффектом смены цвета при наведении */}
            <div className="w-16 h-16 mb-6 flex items-center justify-center rounded-full bg-black border-[10px] border-gray-200 transition-all duration-300 group-hover:bg-white group-hover:border-white/30">
              <item.icon
                size={30}
                className="text-white transition-colors duration-300 group-hover:text-black"
              />
            </div>
            <h3 className="text-3xl font-bold mb-2 transition-colors duration-300 group-hover:text-white">
              {item.value}
            </h3>
            <p className="text-sm text-center transition-colors duration-300 group-hover:text-white">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      {/* Секция 3: Команда (Карусель Swiper) */}
      <section className="mb-30">
        <Swiper
          modules={[Pagination]}
          spaceBetween={30}
          pagination={{ clickable: true }}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12"
        >
          {teamMembers.map((member) => (
            <SwiperSlide key={member.id}>
              <div className="flex flex-col">
                {/* Фон для изображения */}
                <div className="bg-[#F5F5F5] flex justify-center items-end h-[430px] rounded-md overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="rounded-md"
                  />
                </div>
                {/* Информация о сотруднике */}
                <div className="mt-6">
                  <h4 className="text-2xl font-bold tracking-wider">
                    {member.name}
                  </h4>
                  <p className="text-gray-500 mb-4">{member.role}</p>
                  <div className="flex gap-4">
                    <TwitterIcon className="cursor-pointer hover:text-[#DB4444] transition-colors" size={20} />
                    <InstagramIcon className="cursor-pointer hover:text-[#DB4444] transition-colors" size={20} />
                    <LinkedinIcon className="cursor-pointer hover:text-[#DB4444] transition-colors" size={20} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Секция 4: Особенности (Нижняя часть) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-10">
        {features.map((feature, index) => (
          <div key={index} className="flex flex-col items-center text-center">
            <div className="mb-6 flex justify-center items-center">
              <img
                src={feature.icon}
                alt={feature.title}
                className="w-16 h-16 md:w-20 md:h-20"
              />
            </div>
            <h5 className="text-lg font-bold uppercase mb-2">
              {feature.title}
            </h5>
            <p className="text-sm text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
};

export default AboutPage;
