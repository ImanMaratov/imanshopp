import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useLanguage } from '../../context/LanguageContext'
import { useFavorites } from '../../context/FavoritesContext'
import './Header.css'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const cartItems = useSelector(state => state.cart.items)
  const navigate = useNavigate()
  const { language, setLanguage, t } = useLanguage()
  const { favorites } = useFavorites()
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-text">SweetNest</span>
        </Link>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>
            {t('home')}
          </Link>
          <Link to="/team" className="nav-link" onClick={closeMenu}>
            {t('team')}
          </Link>
          <Link to="/about" className="nav-link" onClick={closeMenu}>
            {t('about')}
          </Link>
          <Link to="/contacts" className="nav-link" onClick={closeMenu}>
            {t('contacts')}
          </Link>
          <div className="header-controls">
            <div className="language-selector">
              <button
                className={`lang-btn ${language === 'ru' ? 'active' : ''}`}
                onClick={() => setLanguage('ru')}
                title="Русский"
              >
                RU
              </button>
              <button
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => setLanguage('en')}
                title="English"
              >
                EN
              </button>
              <button
                className={`lang-btn ${language === 'kg' ? 'active' : ''}`}
                onClick={() => setLanguage('kg')}
                title="Кыргызча"
              >
                KG
              </button>
            </div>
            <button 
              className="favorites-button"
              onClick={() => {
                navigate('/favorites')
                closeMenu()
              }}
              title={t('favorites')}
            >
              <span>❤️</span> {t('favorites')} {favorites.length > 0 && <span className="favorites-badge">{favorites.length}</span>}
            </button>
            <button 
              className="cart-button" 
              onClick={() => {
                navigate('/cart')
                closeMenu()
              }}
            >
              <span>🛒</span> {t('cart')} {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </nav>

        <button 
          className={`burger-menu ${isMenuOpen ? 'burger-open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  )
}

export default Header

