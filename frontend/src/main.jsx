import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from './landing_page/Navbar';
import SignupPage from './landing_page/signup/SignupPage';
import HomePage from './landing_page/home/HomePage';
import AboutPage from './landing_page/about/AboutPage';
import ProductsPage from './landing_page/products/ProductsPage';
import PricingPage from './landing_page/pricing/Pricingpage';
import Footer from './landing_page/Footer';
import SupportPage from './landing_page/support/SupportPage';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/signup" element={<SignupPage />}/>
      <Route path="/about" element={<AboutPage />} />
      <Route path='/products' element={<ProductsPage/>} />
      <Route path='/pricing' element={<PricingPage/>} />
      <Route path='/support' element={<SupportPage/>} />
    </Routes>
    <Footer />
    </BrowserRouter>
  </StrictMode>
)
