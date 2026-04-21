import { createBrowserRouter } from "react-router-dom";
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
        element: (
          <div className="p-8 min-h-[50vh] flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold mb-4">Контакты</h1>
            <p className="text-gray-600">Заглушка для Contact Page</p>
          </div>
        )
      },
      {
        path: "about",
        element: (
          <div className="p-8 min-h-[50vh] flex flex-col items-center justify-center">
            <h1 className="text-3xl font-bold mb-4">О нас</h1>
            <p className="text-gray-600">Заглушка для About Page</p>
          </div>
        )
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
        element: <CheckoutPage />,
      },
      {
        path: "wishlist",
        element: <WishlistPage />,
      },
      {
        path: "account",
        element: <AccountPage />,
      },
      {
        path: "products",
        element: <div className="p-8 min-h-[50vh] flex flex-col items-center justify-center"><h1 className="text-3xl font-bold">All Products</h1></div>,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      }
    ],
  },
]);
