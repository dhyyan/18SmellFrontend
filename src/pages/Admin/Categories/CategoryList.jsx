import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../../../services/api';

const CategoryList = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories/list');
      setCategories(response.data || []);
    } catch (error) {
      console.error("Error fetching categories", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id, name) => {
    toast((t) => (
      <div style={{
        padding: '4px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontWeight: '600', fontSize: '14px', color: '#111827' }}>Confirm Deletion</span>
          <span style={{ fontSize: '13px', color: '#4b5563' }}>
            Are you sure you want to delete category <strong>{name}</strong>?
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <button
            onClick={() => toast.dismiss(t.id)}
            style={{
              padding: '6px 12px',
              border: '1px solid #d1d5db',
              borderRadius: '6px',
              backgroundColor: '#fff',
              color: '#374151',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              const loadingToast = toast.loading('Deleting category...');
              try {
                await api.delete(`/admin/categories/delete/${id}`);
                setCategories(prev => prev.filter(c => c._id !== id));
                toast.success('Category deleted successfully!', { id: loadingToast });
              } catch (error) {
                console.error('Error deleting category', error);
                const errMsg = error.response?.data?.message || error.message || 'Error deleting category';
                toast.error(errMsg, { id: loadingToast });
              }
            }}
            style={{
              padding: '6px 12px',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: '#dc2626',
              color: '#fff',
              fontSize: '12px',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            Delete
          </button>
        </div>
      </div>
    ), {
      duration: 8000,
      position: 'top-center',
      style: {
        minWidth: '300px',
        background: '#fff',
        borderRadius: '12px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        border: '1px solid #f3f4f6',
        padding: '12px 16px'
      }
    });
  };

  return (
    <div>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Categories</h1>
        <button className="admin-btn admin-btn-primary" onClick={() => navigate('/admin/categories/add')}>
          <Plus size={18} />
          Add Category
        </button>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center' }}>Loading categories...</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category._id}>
                  <td style={{ fontWeight: 500 }}>{category.name}</td>
                  <td>{category.description || 'N/A'}</td>
                  <td>
                    <span className={`status-badge ${(category.status === 'active' || category.status === undefined) ? 'status-active' : 'status-inactive'}`}>
                      {(category.status === 'active' || category.status === undefined) ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="admin-action-icons">
                      <button className="admin-icon-btn" onClick={() => navigate(`/admin/categories/edit/${category._id}`)}>
                        <Edit2 size={16} />
                      </button>
                      <button className="admin-icon-btn delete" onClick={() => handleDelete(category._id, category.name)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '40px' }}>No categories found.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default CategoryList;
