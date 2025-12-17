import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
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

  const toggleMenu = () => setIsMenuOpen(prev => !prev)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="header">
      <div className="header-container">
        <NavLink to="/" className="logo" onClick={closeMenu}>
          <span className="logo-text">SweetNest</span>
        </NavLink>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            {t('home')}
          </NavLink>

          <NavLink
            to="/team"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            {t('team')}
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            {t('about')}
          </NavLink>

          <NavLink
            to="/contacts"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
            onClick={closeMenu}
          >
            {t('contacts')}
          </NavLink>

          <div className="header-controls">
            <div className="language-selector">
              <button
                className={`lang-btn ${language === 'ru' ? 'active' : ''}`}
                onClick={() => setLanguage('ru')}
              >
                RU
              </button>
              <button
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => setLanguage('en')}
              >
                EN
              </button>
              <button
                className={`lang-btn ${language === 'kg' ? 'active' : ''}`}
                onClick={() => setLanguage('kg')}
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
            >
              ❤️ {t('favorites')}
              {favorites.length > 0 && (
                <span className="favorites-badge">{favorites.length}</span>
              )}
            </button>

            <button
              className="cart-button"
              onClick={() => {
                navigate('/cart')
                closeMenu()
              }}
            >
              🛒 {t('cart')}
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
          </div>
        </nav>

        <button
          className={`burger-menu ${isMenuOpen ? 'burger-open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Header
