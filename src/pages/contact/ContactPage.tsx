import React, { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Схема валидации для формы контактов.
 * Все поля обязательны к заполнению. Email должен соответствовать формату.
 */
const ContactSchema = Yup.object().shape({
  name: Yup.string().required('Name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  phone: Yup.string().required('Phone number is required'),
  message: Yup.string().required('Message is required'),
});

export const ContactPage: React.FC = () => {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  /**
   * Обработка отправки формы.
   * Имитирует запрос к API, логирует данные и сбрасывает форму.
   */
  const handleSubmit = (values: any, { resetForm }: any) => {
    // Логируем значения в консоль для проверки (мок-отправка)
    console.log('Contact form submitted:', values);
    
    // Отображаем сообщение об успехе
    setSuccessMessage('Message sent successfully!');
    
    // Очищаем форму
    resetForm();
    
    // Скрываем сообщение через 3 секунды
    setTimeout(() => {
      setSuccessMessage(null);
    }, 3000);
  };

  return (
    <div className="max-w-[1250px] mx-auto px-4 py-10 font-poppins min-h-screen">
      {/* Хлебные крошки (Breadcrumbs) */}
      <nav className="mb-10 text-sm">
        <Link to="/" className="text-gray-500 hover:text-black">Home</Link>
        <span className="mx-2 text-gray-500">/</span>
        <span className="text-black font-medium">Contact</span>
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Левая колонка: Информация об организации */}
        <aside className="lg:w-[340px] bg-white rounded-md p-8 shadow-[0_0_15px_rgba(0,0,0,0.05)]">
          {/* Секция: Звонок нам */}
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-[#DB4444] rounded-full flex items-center justify-center text-white">
                <Phone size={24} />
              </div>
              <h3 className="text-base font-medium">Call To Us</h3>
            </div>
            <p className="text-sm mb-4">We are available 24/7, 7 days a week.</p>
            <p className="text-sm">Phone: +8801611112222</p>
          </div>

          <hr className="border-gray-200 mb-8" />

          {/* Секция: Письмо нам */}
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 bg-[#DB4444] rounded-full flex items-center justify-center text-white">
                <Mail size={24} />
              </div>
              <h3 className="text-base font-medium">Write To US</h3>
            </div>
            <p className="text-sm mb-4">Fill out our form and we will contact you within 24 hours.</p>
            <p className="text-sm mb-4">Emails: customer@exclusive.com</p>
            <p className="text-sm">Emails: support@exclusive.com</p>
          </div>
        </aside>

        {/* Правая колонка: Форма обратной связи */}
        <main className="flex-1 bg-white rounded-md p-8 shadow-[0_0_15px_rgba(0,0,0,0.05)]">
          <Formik
            initialValues={{ name: '', email: '', phone: '', message: '' }}
            validationSchema={ContactSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="flex flex-col h-full">
                {/* Верхний ряд инпутов */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                  <div className="flex flex-col">
                    <Field
                      name="name"
                      placeholder="Name"
                      className="bg-[#F5F5F5] p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] text-sm"
                    />
                    <ErrorMessage name="name" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                  <div className="flex flex-col">
                    <Field
                      name="email"
                      type="email"
                      placeholder="Email"
                      className="bg-[#F5F5F5] p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] text-sm"
                    />
                    <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                  <div className="flex flex-col">
                    <Field
                      name="phone"
                      placeholder="Phone"
                      className="bg-[#F5F5F5] p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] text-sm"
                    />
                    <ErrorMessage name="phone" component="div" className="text-red-500 text-xs mt-1" />
                  </div>
                </div>

                {/* Поле для сообщения */}
                <div className="flex flex-col mb-6">
                  <Field
                    as="textarea"
                    name="message"
                    placeholder="Your Message"
                    className="bg-[#F5F5F5] p-3 rounded outline-none focus:ring-1 focus:ring-[#DB4444] text-sm h-[207px] resize-none"
                  />
                  <ErrorMessage name="message" component="div" className="text-red-500 text-xs mt-1" />
                </div>

                {/* Кнопка отправки и сообщение об успехе */}
                <div className="flex justify-end items-center gap-4 mt-auto">
                  {successMessage && (
                    <p className="text-green-500 text-sm font-medium">
                      {successMessage}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#DB4444] text-white px-12 py-4 rounded hover:bg-[#c23b3b] transition duration-300 font-medium text-sm self-end"
                  >
                    Send Message
                  </button>
                </div>
              </Form>
            )}
          </Formik>
        </main>
      </div>
    </div>
  );
};


export default ContactPage;
