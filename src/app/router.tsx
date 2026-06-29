import { createBrowserRouter, Navigate } from "react-router-dom";
import { MainLayout } from "./layouts/MainLayout";
import { HomePage } from "../pages/home/HomePage";
import { LoginPage } from "../pages/LoginPage";
import { SignUpPage } from "../pages/SignUpPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ProductDetailsPage } from "../pages/product/ProductDetailsPage";
import { CartPage } from "../pages/cart/CartPage";
import { WishlistPage } from "../pages/wishlist/WishlistPage";
import { CheckoutPage } from "../pages/checkout/CheckoutPage";
import AccountPage from "../pages/account/AccountPage";
import { ContactPage } from "../pages/contact/ContactPage";
import AboutPage from "../pages/about/AboutPage";
import AllProductsPage from "../pages/product/AllProductsPage";
import { useAuthStore } from "../shared/store/useAuthStore";

/*
  PrivateRoute — охранный компонент для защищённых страниц.
  Получает children и рендерит их только если пользователь авторизован.
  Если не авторизован — перенаправляем на /login с сохранением target-URL через state,
  чтобы после логина можно было вернуть юзера назад (если нужно в будущем).
*/
const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = useAuthStore.getState().isAuthenticated;
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "signup",
        element: <SignUpPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "product/:id",
        element: <ProductDetailsPage />,
      },
      {
        path: "cart",
        element: <CartPage />,
      },
      {
        path: "checkout",
        element: (
          <PrivateRoute>
            <CheckoutPage />
          </PrivateRoute>
        ),
      },
      {
        path: "wishlist",
        element: <WishlistPage />,
      },
      {
        path: "account",
        element: (
          <PrivateRoute>
            <AccountPage />
          </PrivateRoute>
        ),
      },
      {
        path: "products",
        element: <AllProductsPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      }
    ],
  },
]);
