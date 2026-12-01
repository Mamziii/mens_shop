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

const routes = [
  // صفحات ثابت (باید قبل از روت‌های داینامیک باشند)
  { path: "/", element: <Home /> },
  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "/cart", element: <Cart /> },
  { path: "/discounts", element: <DiscountProducts /> },
  { path: "/new-products", element: <NewProducts /> },
  { path: "/سفارشات من", element: <UserOrders /> },
  { path: "/داشبورد", element: <UserInfos /> },

  // جزئیات محصول: /پیراهن/12  یا  /کفش روزمره/5
  { path: "/:category/:id", element: <ProductDetails /> },

  // لیست دسته‌بندی: /پیراهن  یا  /کلاه
  { path: "/:category", element: <CategoryPage /> },

  // ۴۰۴
  { path: "*", element: <NotFound /> },
];

export default routes;