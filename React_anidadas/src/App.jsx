//import React from 'react'

import { Route, Routes } from "react-router-dom";

import Header from "./components/Header/Header";
import Navbar from "./components/Narbar/Navbar";
import Footer from "./components/Footer/Footer";

import Home from "./pages/Home";

import Products from "./pages/Products";
import Male from "./pages/Male";
import Female from "./pages/Female";

import Contact from "./pages/Contact";


const App = () => {
  return (
    <>
      <Header />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
          <Route path="/products/male" element={<Male />} />
          <Route path="/products/female" element={<Female/>} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
