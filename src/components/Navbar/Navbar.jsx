import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Armchair, Search, User, Heart, ShoppingCart, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Navbar.css';

export default function Navbar() {

  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const closeMenu = () => setMenuOpen(false);

  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage || 'en';
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  useEffect(() => {
    const updateNavbarHeight = () => {
      if (headerRef.current) {
        const height = headerRef.current.offsetHeight;
        document.documentElement.style.setProperty('--navbar-height', `${height}px`);
      }
    };

    updateNavbarHeight();

    const observer = new ResizeObserver(updateNavbarHeight);
    if (headerRef.current) {
      observer.observe(headerRef.current);
    }

    window.addEventListener('resize', updateNavbarHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateNavbarHeight);
    };
  }, []);

  return (
    <header className='navbar-header'>
      <div className="container">

        <div className="left-section">
          <button type='button' className='menu-toggle' aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((prev) => !prev)}>
            {menuOpen ? <X className='action-icon' strokeWidth={1.75} /> : <Menu className='action-icon' strokeWidth={1.75} />}
          </button>

          <Link to="/" className='logo' onClick={closeMenu}>
            <Armchair className='logo-icon' />
            <span className="logo-text">Furniq</span>
          </Link>

          <nav className="nav">
            <Link to="/categories" className='nav-link'>{t('navbar.categories')}</Link>
            <Link to="/products" className='nav-link'>{t('navbar.products')}</Link>
          </nav>
        </div>

        <div className="right-section">
          <div className="search-wrapper">
            <Search className='search-icon' />
            <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder={t('navbar.search')} className='search-input'/>
          </div>

          <div className="lang-switcher lang-desktop" role='group' aria-label='Language'>
            <button type='button' className={`lang-btn ${currentLang === 'en' ? 'is-active' : ''}`} aria-pressed={currentLang === 'en'} onClick={() => changeLanguage('en')}>EN</button>
            <span className="lang-divider" aria-hidden="true">|</span>
            <button type='button' className={`lang-btn ${currentLang === 'hu' ? 'is-active' : ''}`} aria-pressed={currentLang === 'hu'} onClick={() => changeLanguage('hu')}>HU</button>
          </div>

          <div className="actions">
            <Link to="/favourites" aria-label='Favourites' className='icon-btn' onClick={closeMenu}>
              <Heart className='action-icon' strokeWidth={1.75} />
              <span className="badge">0</span>
            </Link>

            <Link to="/cart" aria-label='Cart' className='icon-btn' onClick={closeMenu}>
              <ShoppingCart className='action-icon' strokeWidth={1.75} />
              <span className="badge">0</span>
            </Link>

            <Link to="/profile" aria-label='Profile' className='icon-btn' onClick={closeMenu}>
              <User className='action-icon' strokeWidth={1.75} />
            </Link>
          </div>
        </div>

      </div>

      <div className={`mobile-drawer-wrapper ${menuOpen ? 'is-open' : ''}`} aria-hidden={!menuOpen}>
        <nav className="mobile-drawer" aria-label='Mobile navigation'>
          <Link to="/categories" className="mobile-nav-link" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
            {t('navbar.categories')}
          </Link>
          <Link to="/products" className="mobile-nav-link" tabIndex={menuOpen ? 0 : -1} onClick={closeMenu}>
            {t('navbar.products')}
          </Link>

          <div className='lang-switcher lang-mobile' role='group' aria-label='Language'>
            <button type='button' className={`lang-btn ${currentLang === 'en' ? 'is-active' : ''}`} aria-pressed={currentLang === 'en'} tabIndex={menuOpen ? 0 : -1} onClick={() => {changeLanguage('en'); closeMenu();}}>EN</button>
            <span className="lang-divider" aria-hidden="true">|</span>
            <button type='button' className={`lang-btn ${currentLang === 'hu' ? 'is-active' : ''}`} aria-pressed={currentLang === 'hu'} tabIndex={menuOpen ? 0 : -1} onClick={() => {changeLanguage('hu'); closeMenu();}}>HU</button>
          </div>
        </nav>
      </div>

    </header>
  )
}
