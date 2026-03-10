import React from 'react';
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';

const Navbar = () => {
    const router = useNavigate();
    return (
        <>
            <nav className="navbar">
      <div className="nav-logo">ShopEase</div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/product">Products</Link></li>
        <li><Link to="/login">Login</Link></li>
        <li><Link to="/register" className="register-btn">Register</Link></li>
        <li><Link to="/ProductForm">New Product</Link></li>
      </ul>
    </nav>
        </>
    )
}

export default Navbar
