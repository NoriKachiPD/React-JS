import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.scss";
import { MdFoodBank } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import { FaShoppingCart } from "react-icons/fa";
import { useSidebarContext } from '../../context/sidebarContext';
import { useCartContext } from '../../context/cartContext';
import axios from 'axios';

const Navbar = () => {
  const { openSidebar } = useSidebarContext();
  const { cart } = useCartContext();
  const [scrolled, setScrolled] = useState(false);
  const [userRole, setUserRole] = useState(""); // state lưu Role của người dùng
  const navigate = useNavigate();

  const handleScroll = () => {
    const offset = window.scrollY;
    if (offset > 60) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    fetchUserData(); // Lấy thông tin người dùng khi trang được render
  }, []);

  // Hàm lấy thông tin người dùng từ API
  const fetchUserData = async () => {
    try {
      const { data } = await axios.get("https://676a0a7c863eaa5ac0dd326f.mockapi.io/User");
      const storedUsername = localStorage.getItem("username"); // Lấy Username từ localStorage

      // Tìm người dùng trong dữ liệu API dựa trên Username
      const user = data.find((user) => user.Username === storedUsername);
      if (user) {
        setUserRole(user.Role); // Lưu Role vào state
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleCartClick = () => {
    navigate("/cart");
  };

  const handleUserManagementClick = () => {
    navigate("/Admin"); // Điều hướng đến trang Admin khi nhấn User Management
  };

  return (
    <nav className={`navbar bg-orange flex align-center ${scrolled ? 'scrolled' : ""}`}>
      <div className='container w-100'>
        <div className='navbar-content text-white'>
          <div className='brand-and-toggler flex align-center justify-between'>
            <Link to="/home" className='navbar-brand fw-3 fs-22 flex align-center'>
              <MdFoodBank />
              <span className='navbar-logo'>NoriKachi</span>
            </Link>
            <div className='navbar-btns flex align-center'>
              <button type="button" className='navbar-show-btn text-white' onClick={() => openSidebar()}>
                <IoMdMenu size={25} />
              </button>
              <button 
                type="button" 
                className='navbar-cart-btn text-white flex align-center' 
                onClick={handleCartClick}
              >
                <FaShoppingCart size={20} />
                <span className='cart-count text-white'>{cart.length}</span>
              </button>

              {/* Chỉ hiển thị nút User Management nếu Role là "Admin" */}
              {userRole === "Admin" && (
                <button 
                  type="button" 
                  className='navbar-user-management-btn text-white' 
                  onClick={handleUserManagementClick}
                >
                  User Management
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;