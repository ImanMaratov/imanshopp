import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchProducts } from '../../api/mockApi'
import { useLanguage } from '../../context/LanguageContext'
import ProductCard from '../../components/ProductCard/ProductCard'
import Team from '../../pages/Team/Team'
import About from '../../pages/About/About'
import Contaacts from '../../pages/Contacts/Contacts'
import './Home.css'

const HOME_LIMIT = 20

const Home = () => {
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

  const displayedProducts =
    selectedCategory === 'all'
      ? filteredProducts.slice(0, HOME_LIMIT)
      : filteredProducts

  const handleViewDetails = (productId) => {
    navigate(`/product/${productId}`)
  }

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">{t('welcome')}</h1>
          <p className="hero-subtitle">{t('subtitle')}</p>
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder={t('search')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <h2 className="section-title">{t('categories')}</h2>

          <div className="categories">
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
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <h2 className="section-title">
            {selectedCategory === 'all'
              ? t('allProducts')
              : categories.find(c => c.id === selectedCategory)?.name}
          </h2>

          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>
              <p>{t('loading')}</p>
            </div>
          ) : (
            <>
              <div className="products-grid">
                {displayedProducts.length > 0 ? (
                  displayedProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onViewDetails={handleViewDetails}
                    />
                  ))
                ) : (
                  <p style={{ textAlign: 'center', gridColumn: '1 / -1', padding: '2rem' }}>
                    {t('notFound')}
                  </p>
                )}
              </div>

              {selectedCategory === 'all' && filteredProducts.length > HOME_LIMIT && (
                <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                  <button
                    className="view-all-btn"
                    onClick={() => navigate('/products')}
                  >
                    {t('allProducts')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Team />
      <About />
      <Contaacts />
    </div>
  )
}

export default Home
