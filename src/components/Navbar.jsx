import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ShoppingBag, User } from 'lucide-react';

const Navbar = () => {
    const { currentUser } = useAuth();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'nav-scrolled' : ''}`}>
            <div className="nav-links">
                <Link to="/shop">Shop</Link>
                <Link to="/gallery">Gallery</Link>
            </div>
            <div className="nav-brand">
                <Link to="/">PPP</Link>
            </div>
            <div className="nav-actions">
                <Link to="/auth" className="icon-link">
                    {currentUser ? <span className="user-name">{currentUser.email.split('@')[0]}</span> : "Login"}
                </Link>
                <button className="cart-btn">
                    Cart (0)
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
