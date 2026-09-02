import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';
import { toast } from 'react-hot-toast';
import './AdminProducts.css';
import api from '../../../services/api';

const getImageUrl = (imagePath) => {
  if (!imagePath) return 'https://via.placeholder.com/50';
  if (typeof imagePath !== 'string') return 'https://via.placeholder.com/50';
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('data:')) {
    return imagePath;
  }
  return `http://localhost:5000${imagePath}`;
};

const ProductList = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/admin/products/list');
      setProducts(response.data.data || response.data || []);
    } catch (error) {
      console.error("Error fetching products", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/admin/products/delete/${id}`);
        setProducts(products.filter(p => p._id !== id));
        toast.success('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product', error);
        toast.error('Failed to delete product');
      }
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Products</h1>
        <button className="admin-btn admin-btn-primary" onClick={() => navigate('/admin/products/add')}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading products...</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td>
                    <div className="admin-product-img" style={{ backgroundImage: `url(${getImageUrl(product.imageUrl || product.image)})`, backgroundSize: 'cover' }}></div>
                  </td>
                  <td style={{ fontWeight: 500 }}>{product.name}</td>
                  <td>{typeof product.category === 'object' && product.category ? product.category.name : (product.category || 'N/A')}</td>
                  <td>${product.price}</td>
                  <td>
                    <span className={`status-badge ${product.stock > 0 ? 'status-active' : 'status-inactive'}`}>
                      {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-action-icons">
                      <button className="admin-icon-btn" onClick={() => navigate(`/admin/products/edit/${product._id}`)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="admin-icon-btn delete" onClick={() => handleDelete(product._id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>No products found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ProductList;
