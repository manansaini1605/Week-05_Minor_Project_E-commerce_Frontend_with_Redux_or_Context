import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

import SearchBar from './SearchBar';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const cartItemsCount = useSelector(
  (state) =>
    state.cart.cartItems?.length || 0
);

const wishlistItemsCount = useSelector(
  (state) =>
    state.wishlist.wishlistItems?.length || 0
);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          <span>ShopVerse</span>
        </Link>

        <div className="desktop-search">
          <SearchBar />
        </div>

        <nav
          className={`nav-links ${
            mobileMenuOpen ? 'show-menu' : ''
          }`}
        >
          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/products">
            Products
          </NavLink>

          <NavLink to="/wishlist">
            Wishlist
            <span className="nav-badge">
              {wishlistItemsCount}
            </span>
          </NavLink>

          <NavLink to="/cart">
            Cart
            <span className="nav-badge">
              {cartItemsCount}
            </span>
          </NavLink>

          <NavLink to="/login">
            Login
          </NavLink>
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className="mobile-search">
        <SearchBar />
      </div>
    </header>
  );
};

export default Navbar;