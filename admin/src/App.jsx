import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

import CategoryList from "./pages/category/CategoryList";
import CreateCategory from "./pages/category/CreateCategory";
import EditCategory from "./pages/category/EditCategory";

// Product Pages
import CreateProduct from "./pages/product/CreateProduct";
import ProductList from "./pages/product/ProductList";
import EditProduct from "./pages/product/EditProduct";

import OfferList from "./pages/offer/OfferList";
import CreateOffer from "./pages/offer/CreateOffer";
import EditOffer from "./pages/offer/EditOffer";

import AdminLayout from "./layouts/AdminLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Category */}
          <Route path="/category" element={<CategoryList />} />

          <Route path="/category/create" element={<CreateCategory />} />

          <Route path="/category/edit/:id" element={<EditCategory />} />

          {/* Product */}
          <Route path="/product/create" element={<CreateProduct />} />

          <Route path="/product" element={<ProductList />} />

          <Route path="/product/create" element={<CreateProduct />} />

          <Route path="/product/edit/:id" element={<EditProduct />} />

          {/* Offer */}

          <Route path="/offer" element={<OfferList />} />

          <Route path="/offer/create" element={<CreateOffer />} />

          <Route path="/offer/edit/:id" element={<EditOffer />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
