import { Routes, Route, Outlet } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";

import TopBar from "./components/Header/TopBar";
import Header from "./components/Header/Header";
import CategoryBar from "./components/Header/CategoryBar";
import Footer from "./components/Footer/Footer";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ScrollToTop from "./components/ScrollToTop";
import Success from "./pages/Success";

import UserDashboard from "./pages/UserDashboard";
import DashboardProfile from "./pages/dashboard/Profile";
import DashboardOrders from "./pages/dashboard/Orders";
import DashboardAddress from "./pages/dashboard/Address";

function Layout() {
  return (
    <>
      <TopBar />
      <Header />
      <CategoryBar />

      <Outlet />

      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/success" element={<Success />} />
        <Route path="/dashboard" element={<UserDashboard />}>
          <Route index element={<DashboardProfile />} />
          <Route path="profile" element={<DashboardProfile />} />
          <Route path="orders" element={<DashboardOrders />} />
          <Route path="address" element={<DashboardAddress />} />
        </Route>
      </Routes>
    </>
  );
}
export default App;
