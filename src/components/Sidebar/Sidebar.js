import React, { useState, useEffect } from 'react';
import { useSidebarContext } from '../../context/sidebarContext';
import { ImCancelCircle } from "react-icons/im";
import "./Sidebar.scss";
import { Link, useNavigate } from "react-router-dom";
import { useMealContext } from '../../context/mealContext';
import axios from 'axios';

const Sidebar = () => {
    const { isSidebarOpen, closeSidebar } = useSidebarContext();
    const { categories } = useMealContext();
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate("/logIn");
    };

    return (
        <nav className={`sidebar ${isSidebarOpen ? 'sidebar-visible' : ""}`}>
            <button type="button" className='navbar-hide-btn' onClick={() => closeSidebar()}>
                <ImCancelCircle size={24} />
            </button>
            <div className='side-content'>
                <ul className='side-nav'>
                    {
                        categories.map(category => (
                            <li className='side-item' key={category.idCategory}>
                                <Link to={`/meal/category/${category.strCategory}`} className='side-link ls-1 fs-13' onClick={() => closeSidebar()}>
                                    {category.strCategory}
                                </Link>
                            </li>
                        ))
                    }
                </ul>
                <button className='logout-btn' onClick={handleLogout}>Log Out</button>
            </div>
        </nav>
    );
};

export default Sidebar;