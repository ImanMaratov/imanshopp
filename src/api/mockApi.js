const API_URL = 'https://68da7ca423ebc87faa304c96.mockapi.io/product';

export const fetchProducts = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }
    const data = await response.json();
    // Transform API data to match our app structure
    return data.map(product => ({
      id: product.id,
      name: product.title,
      description: product.description,
      price: typeof product.price === 'string' ? parseInt(product.price) : product.price,
      image: product.img || (product.images && product.images[0]) || '',
      category: product.category,
      weight: product.weight,
      calories: product.calories,
      isNew: product.isNew
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};


