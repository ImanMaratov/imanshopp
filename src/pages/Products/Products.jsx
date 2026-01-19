import { useEffect, useState } from 'react'
import { fetchProducts } from '../../api/mockApi'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import ProductCard from '../../components/ProductCard/ProductCard'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { t } = useLanguage()

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true)
      const apiData = await fetchProducts()

      const savedEdits = localStorage.getItem('adminProductEdits')
      const edits = savedEdits ? JSON.parse(savedEdits) : {}

      const mergedProducts = apiData
        .filter(product => !edits[product.id]?.deleted)
        .map(product => {
          if (edits[product.id] && !edits[product.id].deleted) {
            return { ...product, ...edits[product.id] }
          }
          return product
        })

      const newProducts = localStorage.getItem('adminNewProducts')
      const added = newProducts ? JSON.parse(newProducts) : []

      setProducts([...added, ...mergedProducts])
      setLoading(false)
    }

    loadProducts()
  }, [])

  const categories = [
    { id: 'all', name: t('allProducts') },
    { id: 'Кондитерское', name: t('cakes') },
    { id: 'Холодные напитки', name: t('drinks') },
    { id: 'Кофе и чай', name: t('coffee') },
    { id: 'Пицца от Eazzy Pizza & Gelato', name: t('pizza') },
  ]

  let filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter(product => product.category === selectedCategory)

  if (searchQuery) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`)
  }

  return (
    <div className="container" style={{ padding: '3rem 0' }}>
      <h1 style={{ marginBottom: '1.5rem' }}>{t('allProducts')}</h1>

      {/* Поиск */}
      <div className="search-container">
        <input
          type="text"
          className="search-input"
          placeholder={t('search')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Категории */}
      <div className="categories" style={{ margin: '2rem 0' }}>
        {categories.map(category => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Товары */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <p>{t('loading')}</p>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={handleViewDetails}
              />
            ))
          ) : (
            <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>
              {t('notFound')}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default Products
