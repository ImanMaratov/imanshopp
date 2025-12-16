import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFromCart, updateQuantity, clearCart } from '../../store/slices/cartSlice'
import './Cart.css'

const Cart = () => {
  const cartItems = useSelector(state => state.cart.items)
  const dispatch = useDispatch()
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    email: ''
  })

  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)

  const handleOrderSubmit = async (e) => {
    e.preventDefault()
    
    // Формируем список товаров
    const productList = cartItems.map(item => 
      `${item.name} x${item.quantity} (${item.price * item.quantity} сом)`
    ).join('\n')
    
    const orderData = {
      name: orderForm.name,
      email: orderForm.email || '',
      phone: orderForm.phone,
      product: `Товары:\n${productList}\n\nАдрес доставки: ${orderForm.address}\nИтого: ${total} сом`
    }

    try {
      // Отправляем заказ на backend
      const response = await fetch('http://localhost:3001/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
      })

      const result = await response.json()

      if (result.success) {
        alert('Заказ оформлен! Мы свяжемся с вами в ближайшее время.')
        dispatch(clearCart())
        setShowOrderModal(false)
        setOrderForm({ name: '', phone: '', address: '', email: '' })
      } else {
        alert('Ошибка при оформлении заказа. Попробуйте еще раз.')
        console.error('Order error:', result.error)
      }
    } catch (error) {
      console.error('Order submission error:', error)
      alert('Ошибка при отправке заказа. Проверьте, запущен ли сервер.')
    }
  }

  const handleRemove = (id) => {
    dispatch(removeFromCart(id))
  }

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) {
      handleRemove(id)
      return
    }
    dispatch(updateQuantity({ id, quantity: newQuantity }))
  }

  const handleClearCart = () => {
    if (window.confirm('Вы уверены, что хотите очистить корзину?')) {
      dispatch(clearCart())
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="cart">
        <div className="container">
          <h1 className="cart-title">Корзина</h1>
          <div className="cart-empty">
            <p>Ваша корзина пуста</p>
            <a href="/" className="btn btn-primary">Вернуться к покупкам</a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart">
      <div className="container">
        <div className="cart-header">
          <h1 className="cart-title">Корзина</h1>
          <button 
            className="btn btn-secondary"
            onClick={handleClearCart}
          >
            Очистить корзину
          </button>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-image">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150x150?text=No+Image'
                    }}
                  />
                </div>
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">{item.price} сом</p>
                </div>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="quantity">{item.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <p className="cart-item-total">
                    {item.price * item.quantity} сом
                  </p>
                  <button 
                    className="remove-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2 className="summary-title">Итого</h2>
            <div className="summary-row">
              <span>Товаров: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
            </div>
            <div className="summary-row">
              <span>Сумма:</span>
              <span className="summary-total">{total} сом</span>
            </div>
            <button 
              className="btn btn-primary btn-large checkout-btn"
              onClick={() => setShowOrderModal(true)}
            >
              Оформить заказ
            </button>
          </div>
        </div>
      </div>

      {showOrderModal && (
        <div className="modal-overlay" onClick={() => setShowOrderModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close"
              onClick={() => setShowOrderModal(false)}
            >
              ×
            </button>
            <h2>Оформление заказа</h2>
            <form onSubmit={handleOrderSubmit}>
              <div className="form-group">
                <label>Имя *</label>
                <input
                  type="text"
                  required
                  value={orderForm.name}
                  onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                  placeholder="Введите ваше имя"
                />
              </div>
              <div className="form-group">
                <label>Телефон *</label>
                <input
                  type="tel"
                  required
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                  placeholder="+996 XXX XXX XXX"
                />
              </div>
              <div className="form-group">
                <label>Адрес доставки *</label>
                <input
                  type="text"
                  required
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                  placeholder="Введите адрес доставки"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={orderForm.email}
                  onChange={(e) => setOrderForm({...orderForm, email: e.target.value})}
                  placeholder="email@example.com"
                />
              </div>
              <div className="order-summary">
                <p><strong>Итого к оплате:</strong> {total} сом</p>
              </div>
              <button type="submit" className="btn btn-primary btn-large">
                Подтвердить заказ
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart

