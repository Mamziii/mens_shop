import Home from "./Pages/Home/Home";
import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";
import ProductDetails from "./Pages/ProductDetails/ProductDetails";
import Cart from "./Pages/Cart/Cart";
import DiscountProducts from "./Pages/DiscountProducts/DiscountProducts";
import NewProducts from "./Pages/NewProducts/NewProducts";
import NotFound from "./Pages/NotFound/NotFound";
import CategoryPage from "./Pages/Category/CategoryPage";
import UserOrders from "./Pages/User/UserOrders";
import UserInfos from "./Pages/User/UserInfos";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

const routes = [
  // صفحات عمومی
  { path: "/", element: <Home /> },
  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "/discounts", element: <DiscountProducts /> },
  { path: "/new-products", element: <NewProducts /> },

  // سبد خرید — اختیاری: اگر می‌خواهی فقط برای لاگین‌شده باشد، داخل ProtectedRoute بگذار
  { path: "/cart", element: <Cart /> },

  // صفحات خصوصی (نیاز به لاگین)
  {
    path: "/سفارشات من",
    element: (
      <ProtectedRoute>
        <UserOrders />
      </ProtectedRoute>
    ),
  },
  {
    path: "/داشبورد",
    element: (
      <ProtectedRoute>
        <UserInfos />
      </ProtectedRoute>
    ),
  },

  // جزئیات محصول
  { path: "/:category/:id", element: <ProductDetails /> },

  // لیست دسته‌بندی
  { path: "/:category", element: <CategoryPage /> },

  // ۴۰۴
  { path: "*", element: <NotFound /> },
];

export default routes;