
import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ThemeContext } from '../context/ThemeContext';

export default function Navbar() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const cartItems = useSelector((state) => state.cart.items);

  const totalCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className={`navbar ${darkMode ? 'dark' : ''}`}>
      <div className="container nav-content">
        <Link to="/" className="logo">TechStore</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart" className="cart-link">
            Cart <span className="badge">{totalCount}</span>
          </Link>
          <button onClick={toggleTheme} className="theme-btn">
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>
    </nav>
  );
}