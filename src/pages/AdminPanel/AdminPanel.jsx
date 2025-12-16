import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { fetchProducts } from "../../api/mockApi";
import './AdminPanel.css';

const categories = [
  'Кондитерское',
  'Холодные напитки',
  'Кофе и чай',
  'Пицца от Eazzy Pizza & Gelato',
  'Другое'
];

export default function AdminPanel() {
  const { adminLogout } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "Другое"
  });

  useEffect(() => {
    const loadProducts = async () => {
      setLoading(true);
      const apiData = await fetchProducts();
      // Load edited products from localStorage
      const savedEdits = localStorage.getItem('adminProductEdits');
      const edits = savedEdits ? JSON.parse(savedEdits) : {};
      
      // Merge API data with edits (exclude deleted)
      const mergedProducts = apiData
        .filter(product => !edits[product.id]?.deleted)
        .map(product => {
          if (edits[product.id] && !edits[product.id].deleted) {
            return { ...product, ...edits[product.id] };
          }
          return product;
        });
      
      // Add new products from localStorage
      const newProducts = localStorage.getItem('adminNewProducts');
      const added = newProducts ? JSON.parse(newProducts) : [];
      
      setProducts([...added, ...mergedProducts]);
      setLoading(false);
    };
    loadProducts();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      price: "",
      description: "",
      image: "",
      category: "Другое"
    });
    setEditingId(null);
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name || product.title || "",
      price: product.price || "",
      description: product.description || "",
      image: product.image || product.img || "",
      category: product.category || "Другое"
    });
    setEditingId(product.id);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingId) {
      // Update existing product
      const updatedProduct = { ...formData, price: parseFloat(formData.price) || 0 };
      
      // Save edit to localStorage
      const savedEdits = localStorage.getItem('adminProductEdits');
      const edits = savedEdits ? JSON.parse(savedEdits) : {};
      edits[editingId] = updatedProduct;
      localStorage.setItem('adminProductEdits', JSON.stringify(edits));
      
      // Update state
      setProducts(products.map(p => 
        p.id === editingId ? { ...p, ...updatedProduct } : p
      ));
    } else {
      // Add new product
      const newProduct = {
        id: `new_${Date.now()}`,
        ...formData,
        price: parseFloat(formData.price) || 0
      };
      
      // Save new product to localStorage
      const newProducts = localStorage.getItem('adminNewProducts');
      const added = newProducts ? JSON.parse(newProducts) : [];
      added.push(newProduct);
      localStorage.setItem('adminNewProducts', JSON.stringify(added));
      
      setProducts([newProduct, ...products]);
    }
    
    resetForm();
  };

  const deleteProduct = (id) => {
    if (window.confirm("Вы уверены, что хотите удалить этот товар?")) {
      // Remove from edits if exists
      if (id.startsWith('new_')) {
        const newProducts = localStorage.getItem('adminNewProducts');
        const added = newProducts ? JSON.parse(newProducts) : [];
        const filtered = added.filter(p => p.id !== id);
        localStorage.setItem('adminNewProducts', JSON.stringify(filtered));
      } else {
        const savedEdits = localStorage.getItem('adminProductEdits');
        const edits = savedEdits ? JSON.parse(savedEdits) : {};
        edits[id] = { ...edits[id], deleted: true };
        localStorage.setItem('adminProductEdits', JSON.stringify(edits));
      }
      
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const filteredProducts = searchQuery
    ? products.filter(p => 
        (p.name || p.title || "").toLowerCase().includes(searchQuery.toLowerCase())
      )
    : products;

  return (
    <div className="admin-panel">
      <div className="admin-container">
        <div className="admin-header">
          <h1 className="admin-title">Админ-панель</h1>
          <button className="logout-btn" onClick={adminLogout}>Выйти</button>
        </div>

        <div className="admin-form">
          <h2 className="form-title">
            {editingId ? "Редактировать товар" : "Добавить товар"}
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Название товара *</label>
                <input
                  className="form-input"
                  name="name"
                  placeholder="Название товара"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Цена (сом) *</label>
                <input
                  className="form-input"
                  type="number"
                  step="0.01"
                  name="price"
                  placeholder="Цена"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Категория *</label>
                <select
                  className="form-input"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="form-group full-width">
                <label>Описание</label>
                <textarea
                  className="form-input"
                  name="description"
                  placeholder="Описание товара"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>
              <div className="form-group full-width">
                <label>URL изображения</label>
                <input
                  className="form-input"
                  type="url"
                  name="image"
                  placeholder="https://example.com/image.jpg"
                  value={formData.image}
                  onChange={handleInputChange}
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="submit" className="add-btn">
                {editingId ? "Сохранить" : "Добавить"}
              </button>
              {editingId && (
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Отмена
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="products-section">
          <div className="products-header">
            <h2 className="products-title">Товары ({products.length})</h2>
            <input
              type="text"
              className="search-input"
              placeholder="Поиск по названию..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          {loading ? (
            <div className="empty-state">Загрузка...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              {searchQuery ? "Товары не найдены" : "Товары не найдены"}
            </div>
          ) : (
            <div className="products-list">
              {filteredProducts.map((p) => (
                <div key={p.id} className="product-item">
                  <div className="product-info">
                    <div className="product-main-info">
                      <span className="product-name">{p.name || p.title}</span>
                      <span className="product-category">{p.category}</span>
                    </div>
                    <div className="product-details">
                      <span className="product-price">{p.price} сом</span>
                      {p.description && (
                        <span className="product-description">{p.description.substring(0, 50)}...</span>
                      )}
                    </div>
                  </div>
                  <div className="product-actions">
                    <button 
                      className="edit-btn"
                      onClick={() => handleEdit(p)}
                      title="Редактировать"
                    >
                      ✏️
                    </button>
                    <button 
                      className="delete-btn"
                      onClick={() => deleteProduct(p.id)}
                      title="Удалить"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
