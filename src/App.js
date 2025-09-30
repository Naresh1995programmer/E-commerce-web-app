// import logo from './logo.svg';
import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import React, { useState, useEffect } from 'react'
import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import LoginSignUp from './Pages/LoginSignUp';
import Footer from './Components/Footer/Footer';
import kid_banner from "../src/Components/Assets/banner/kids-banner.jpg"
import men_banner from "../src/Components/Assets/banner/mens-banner.jpg"
import women_banner from "../src/Components/Assets/banner/women-banner.jpg"
import { AuthProvider } from './Context/AuthContext';
import PaymentPage from './Components/PaymentPage/PaymentPage';

function App() {
  
  return (
    <div >
      <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop />} />
          <Route path='/mens' element={<ShopCategory banner={men_banner} category="men" />} />
          <Route path='/womens' element={<ShopCategory banner={women_banner} category="women" />} />
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category="kids" />} />
          <Route path='/product/:productId' element={<Product />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/loginSignup' element={<LoginSignUp />} />
          <Route path='/payment' element={<PaymentPage/>} />



        </Routes>
        <Footer />
        </AuthProvider>
      </BrowserRouter>

    </div>
  );
}

export default App;
