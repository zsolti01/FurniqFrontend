import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Armchair, Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {

  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className='navbar-header'>
      <div className="container">

        <div className="left-section">
          <button type='button' className='menu-toggle' aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((prev) => !prev)}>
            {menuOpen ? <X className='action-icon' strokeWidth={1.75} /> : <Menu className='action-icon' strokeWidth={1.75} />}
          </button>
          
          <Link to="/" className='logo'>
            <Armchair className='logo-icon' />
            <span className="logo-text">Furniq</span>
          </Link>

          <nav className="nav">
            <Link to="/categories" className='nav-link'>Categories</Link>
            <Link to="/products" className='nav-link'>Products</Link>
          </nav>
        </div>

        <div className="right-section">
          <div className="search-wrapper">
            <Search className='search-icon' />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder='What are you looking for?' className='search-input'/>
          </div>

          <div className="actions">
            <Link to="/favourites" aria-label='Favourites' className='icon-btn'>
              <Heart className='action-icon' strokeWidth={1.75} />
              <span className="badge">0</span>
            </Link>

            <Link to="/cart" aria-label='Cart' className='icon-btn'>
              <ShoppingCart className='action-icon' strokeWidth={1.75} />
              <span className="badge">0</span>
            </Link>

            <Link to="/profile" aria-label='Profile' className='icon-btn'>
              <User className='action-icon' strokeWidth={1.75} />
            </Link>
          </div>
        </div>

      </div>
    </header>
  )
}
