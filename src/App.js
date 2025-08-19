import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from './context/authContext';
import { Home, MealDetails, Error, Category } from "./pages/index";
import { CartProvider } from './context/cartContext';
import Header from "./components/Header/Header";
import Sidebar from "./components/Sidebar/Sidebar";
import Footer from "./components/Footer/Footer";
import LogIn from "./components/LogInRegister/Login";
import Register from "./components/LogInRegister/Register";
import Admin from './components/LogInRegister/Admin';
import Cart from './pages/Cart/Cart';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CartProvider>
          <Routes>
            <Route path="/" element={<Navigate to="/logIn" />} />
            <Route path="/logIn" element={<LogIn />} />
            <Route path="/register" element={<Register />} />
            <Route path="/Admin" element={<Admin />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/home" element={
              <>
                <Header />
                <Sidebar />
                <Home />
                <Footer />
              </>
            } />
            <Route path="/meal/:id" element={
              <>
                <Header />
                <Sidebar />
                <MealDetails />
                <Footer />
              </>
            } />
            <Route path="/meal/category/:name" element={
              <>
                <Header />
                <Sidebar />
                <Category />
                <Footer />
              </>
            } />
            <Route path="*" element={<Error />} />
          </Routes>
        </CartProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;