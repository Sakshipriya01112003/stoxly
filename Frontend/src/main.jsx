import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Navbar.jsx'
import Footer from './Footer.jsx'
import HomePage from './LandingPage/Home/HomePage.jsx';
import Signup from './LandingPage/Signup/Signup.jsx';
import AboutPage from './LandingPage/About/AboutPage.jsx';
import ProductPage from './LandingPage/Product/ProductPage.jsx';
import Support from './LandingPage/Support/Support.jsx';
import NotFound from './NotFound.jsx';
import PricingPage from './LandingPage/Pricing/PricingPage.jsx';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/products" element={<ProductPage />} />
      <Route path="/pricing" element={<PricingPage />} />
      <Route path="/support" element={<Support />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
    <Footer />
  </BrowserRouter>
)
