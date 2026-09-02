import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'react-hot-toast';
import api from '../../../services/api';

const CategoryForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'active'
  });

  useEffect(() => {
    if (isEditMode) {
      fetchCategory();
    }
  }, [id]);

  const fetchCategory = async () => {
    try {
      const response = await api.get(`/categories/get/${id}`);
      const data = response.data.data || response.data;
      setFormData({
        name: data.name || '',
        description: data.description || '',
        status: data.status || 'active'
      });
    } catch (error) {
      console.error('Error fetching category', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Custom javascript validation (no HTML validation)
    const nameStr = formData.name ? formData.name.trim() : '';
    if (!nameStr) {
      toast.error('Category name cannot be empty or just spaces');
      return;
    }

    const emojiRegex = /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu;
    if (emojiRegex.test(formData.name)) {
      toast.error('Category name cannot contain emojis');
      return;
    }

    try {
      const payload = {
        name: nameStr,
        description: formData.description ? formData.description.trim() : '',
        status: formData.status
      };
      if (isEditMode) {
        await api.put(`/admin/categories/update/${id}`, payload);
        toast.success('Category updated successfully!');
      } else {
        await api.post('/admin/categories/create', payload);
        toast.success('Category added successfully!');
      }
      setTimeout(() => navigate('/admin/categories'), 1000);
    } catch (error) {
      console.error(error);
      const errMsg = error.response?.data?.message || error.message || 'Error saving category';
      toast.error(errMsg);
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button className="admin-icon-btn" onClick={() => navigate('/admin/categories')}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="admin-page-title">{isEditMode ? 'Edit Category' : 'Add New Category'}</h1>
        </div>
      </div>

      <div className="admin-form-container" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          
          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">Category Name</label>
              <input 
                type="text" 
                name="name" 
                className="admin-form-input" 
                value={formData.name} 
                onChange={handleChange} 
              />
            </div>
          </div>

          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">Description</label>
              <textarea 
                name="description" 
                className="admin-textarea" 
                value={formData.description} 
                onChange={handleChange} 
                style={{ minHeight: '80px' }}
              />
            </div>
          </div>

          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">Status</label>
              <select 
                name="status" 
                className="admin-form-input" 
                value={formData.status} 
                onChange={handleChange}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="button" className="admin-btn admin-btn-outline" onClick={() => navigate('/admin/categories')}>Cancel</button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {isEditMode ? 'Update Category' : 'Save Category'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CategoryForm;
