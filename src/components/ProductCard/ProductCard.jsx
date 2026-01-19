import { useLanguage } from '../../context/LanguageContext'
import { useFavorites } from '../../context/FavoritesContext'
import './ProductCard.css'

const ProductCard = ({ product, onViewDetails }) => {
  const { t } = useLanguage()
  const { isFavorite, toggleFavorite } = useFavorites()

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          // onError={(e) => {
          //   e.target.src = 'https://via.placeholder.com/300x300?text=No+Image'
          // }}
        />
        <button
          className={`favorite-btn ${isFavorite(product.id) ? 'active' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            toggleFavorite(product)
          }}
          title={isFavorite(product.id) ? 'Удалить из избранного' : 'Добавить в избранное'}
        >
          {isFavorite(product.id) ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">{product.price} сом</p>
        <div className="product-actions">
          <button 
            className="btn btn-primary"
            onClick={() => onViewDetails(product.id)}
          >
            {t('details')}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

