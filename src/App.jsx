import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Loader from './components/Common/Loader';
import Navbar from './components/Common/Navbar';
import Hero from './components/Landing/Hero';
import CategorySection from './components/Landing/CategorySection';
import ProductShowcase from './components/Landing/ProductShowcase';
import Craftsmanship from './components/Landing/Craftsmanship';
import Lookbook from './components/Landing/Lookbook';
import SmellFinder from './components/Landing/SmellFinder';
import Footer from './components/Common/Footer';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import NotFound from './pages/NotFound';
import Wishlist from './pages/Wishlist';
import ProfileLayout from './pages/Profile/ProfileLayout';
import ProfileInfo from './pages/Profile/ProfileInfo';
import ProfileOrders from './pages/Profile/ProfileOrders';
import ProfileChangePassword from './pages/Profile/ProfileChangePassword';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Otp from './pages/Otp';
import AdminLayout from './pages/Admin/AdminLayout';
import AdminLogin from './pages/Admin/AdminLogin';
import ProductList from './pages/Admin/Products/ProductList';
import ProductForm from './pages/Admin/Products/ProductForm';
import CategoryList from './pages/Admin/Categories/CategoryList';
import CategoryForm from './pages/Admin/Categories/CategoryForm';
import UserList from './pages/Admin/Users/UserList';
import OrderList from './pages/Admin/Orders/OrderList';
import InvoiceList from './pages/Admin/Invoices/InvoiceList';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AuthProvider } from './context/AuthContext';

// Sub-component wrapper for Landing Page to handle cross-page navigation scrolling
const LandingPage = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const targetId = location.state.scrollTo;
      setTimeout(() => {
        if (targetId === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const element = document.getElementById(targetId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 150);
      
      // Clear navigation state to prevent scroll repeats on reload
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  return (
    <>
      <Hero />
      <CategorySection />
      <ProductShowcase />
      <Craftsmanship />
      <Lookbook />
      <SmellFinder />
    </>
  );
};

// Wrapper to show a quick brand loader on route changes
const RouteTransitionLoader = ({ children }) => {
  const location = useLocation();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (location.pathname !== prevPathRef.current) {
      setIsTransitioning(true);
      prevPathRef.current = location.pathname;
      const timer = setTimeout(() => {
        setIsTransitioning(false);
      }, 700);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        {isTransitioning && <Loader key="route-loader" fast={true} />}
      </AnimatePresence>
      <div style={{ visibility: isTransitioning ? 'hidden' : 'visible' }}>
        {children}
      </div>
    </>
  );
};

const MainContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="products" element={<ProductList />} />
          <Route path="products/add" element={<ProductForm />} />
          <Route path="products/edit/:id" element={<ProductForm />} />
          <Route path="categories" element={<CategoryList />} />
          <Route path="categories/add" element={<CategoryForm />} />
          <Route path="categories/edit/:id" element={<CategoryForm />} />
          <Route path="users" element={<UserList />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="invoices" element={<InvoiceList />} />
        </Route>
      </Routes>
    );
  }

  return (
    <>
      <Navbar />
      <RouteTransitionLoader>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/otp" element={<Otp />} />
          <Route path="/profile" element={<ProfileLayout />}>
            <Route index element={<ProfileInfo />} />
            <Route path="orders" element={<ProfileOrders />} />
            <Route path="change-password" element={<ProfileChangePassword />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </RouteTransitionLoader>
      <Footer />
    </>
  );
};

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2400);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AuthProvider>
      <WishlistProvider>
        <CartProvider>
          <Router>
            <Toaster position="top-right" />
            {/* Animated Brand Loader Splash Screen */}
            <AnimatePresence mode="wait">
              {isLoading && <Loader key="loader" />}
            </AnimatePresence>

            {/* Main website page content fades in after loader exit */}
            {!isLoading && (
              <motion.div
                key="main-content"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <MainContent />
              </motion.div>
            )}
          </Router>
        </CartProvider>
      </WishlistProvider>
    </AuthProvider>
  );
}

export default App;
