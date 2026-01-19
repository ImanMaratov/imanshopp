import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../src/context/LanguageContext'
import { useFavorites } from '../src/context/FavoritesContext'
import ProductCard from '../src/components/ProductCard/ProductCard'
import './Favorites.css'

const Favorites = () => {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const { favorites, toggleFavorite } = useFavorites()

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`)
  }

  return (
    <div className="favorites">
      <div className="container">
        <h1 className="page-title">{t('favorites')}</h1>
        
        {favorites.length === 0 ? (
          <div className="favorites-empty">
            <div className="empty-icon"></div>
            <p>{t('emptyFavorites') || 'У вас пока нет избранных товаров'}</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/')}
            >
              {t('returnToShop')}
            </button>
          </div>
        ) : (
          <div className="favorites-content">
            <p className="favorites-count">
              {t('favoritesCount') || 'Избранных товаров'}: {favorites.length}
            </p>
            <div className="products-grid">
              {favorites.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Favorites



