import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import { fetchProducts } from '../../api/mockApi'
import './ProductDetail.css'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true)
      const apiData = await fetchProducts()
      
      // Load edited products from localStorage
      const savedEdits = localStorage.getItem('adminProductEdits')
      const edits = savedEdits ? JSON.parse(savedEdits) : {}
      
      // Merge API data with edits (exclude deleted)
      const mergedProducts = apiData
        .filter(product => !edits[product.id]?.deleted)
        .map(product => {
          if (edits[product.id] && !edits[product.id].deleted) {
            return { ...product, ...edits[product.id] }
          }
          return product
        })
      
      // Add new products from localStorage
      const newProducts = localStorage.getItem('adminNewProducts')
      const added = newProducts ? JSON.parse(newProducts) : []
      
      const allProducts = [...added, ...mergedProducts]
      const foundProduct = allProducts.find(p => p.id === id && !edits[p.id]?.deleted)
      setProduct(foundProduct)
      setLoading(false)
    }
    loadProduct()
  }, [id])

  if (loading) {
    return (
      <div className="product-detail">
        <div className="container">
          <p>Загрузка...</p>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="product-detail">
        <div className="container">
          <p>Товар не найден</p>
          <button onClick={() => navigate('/')} className="btn btn-primary">
            Вернуться на главную
          </button>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    dispatch(addToCart(product))
  }

  return (
    <div className="product-detail">
      <div className="container">
        <button 
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Назад
        </button>

        <div className="product-detail-content">
          <div className="product-detail-image">
            <img 
              src={product.image} 
              alt={product.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/500x500?text=No+Image'
              }}
            />
          </div>

          <div className="product-detail-info">
            <h1 className="product-detail-name">{product.name}</h1>
            <p className="product-detail-price">{product.price} сом</p>
            <div className="product-detail-description">
              <h3>Описание</h3>
              <p>{product.description}</p>
              {product.weight && (
                <p><strong>Вес:</strong> {product.weight}</p>
              )}
              {product.calories && (
                <p><strong>Калории:</strong> {product.calories}</p>
              )}
            </div>
            <button 
              className="btn btn-primary btn-large"
              onClick={handleAddToCart}
            >
              Добавить в корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail

