import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from '../pages/public/Home';
import Shop from '../pages/public/Shop';
import Story from '../pages/public/Story';
import Contact from '../pages/public/Contact';
import Cart from '../pages/public/Cart';
import BarCartel from '../pages/public/BarCartel';
import ProductDetail from '../pages/public/ProductDetail';
import CheckoutSuccess from '../pages/public/CheckoutSuccess';
import Login from '../pages/auth/login';
import Signup from '../pages/auth/Signup';
import ForgotPass from '../pages/auth/ForgotPass';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/our-story" element={<Story />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/BarCartel" element={<BarCartel />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/checkout-success" element={<CheckoutSuccess />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPass />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
