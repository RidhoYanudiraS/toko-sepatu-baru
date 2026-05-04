import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ProfilePage from "./pages/ProfilePage";
import CartPage from "./pages/CartPage";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./pages/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import ProductManagement from "./pages/ProductManagement";
import CategoryManagement from "./pages/CategoryManagement";
import ProductDetailPage from "./pages/ProductDetailPage";
import OrderManagement from "./pages/OrderManagement";
import Footer from "./components/Footer";
import CustomerOrdersPage from "./pages/CustomerOrdersPage";
import FAQPage from "./pages/FAQPage";
import AboutPage from "./pages/AboutPage";
import PaymentMethodsManagement from "./pages/PaymentMethodsManagement";
import WishlistPage from "./pages/WishlistPage";
import { WishlistProvider } from "./contexts/WishlistContext";

const App = () => {
  return (
    <WishlistProvider>
    <Router>
      <Routes>
        {/* Public Routes with Navbar */}
        <Route
          path="/*"
          element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/my-orders" element={<CustomerOrdersPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/about" element={<AboutPage />} />
              </Routes>
              <Footer />
            </>
          }
        />

        {/* Admin Routes with Sidebar */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requireAdmin>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<ProductManagement />} />
          <Route path="categories" element={<CategoryManagement />} />
          <Route path="orders" element={<OrderManagement />} />
          <Route path="payment-methods" element={<PaymentMethodsManagement />} />
        </Route>
      </Routes>

      <Toaster />
    </Router>
    </WishlistProvider>
  );
};

export default App;
