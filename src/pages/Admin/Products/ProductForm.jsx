import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, UploadCloud, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-hot-toast';
import ReactCrop from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';
import './AdminProducts.css';
import api from '../../../services/api';

const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  if (typeof imagePath !== 'string') return null;
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://') || imagePath.startsWith('data:')) {
    return imagePath;
  }
  return `http://localhost:5000${imagePath}`;
};

const ProductForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    smellType: '',
    description: '',
    about: '',
    price: '',
    category: '',
    volume: '',
    stock: '',
    image: null
  });
  const [imagePreview, setImagePreview] = useState(null);
  const [categories, setCategories] = useState([]);
  
  // Cropper state
  const [crop, setCrop] = useState({ unit: '%', width: 50, aspect: 1 });
  const [completedCrop, setCompletedCrop] = useState(null);
  const [showCropper, setShowCropper] = useState(false);
  const imgRef = React.useRef(null);

  useEffect(() => {
    fetchCategories();
    if (isEditMode) {
      // Fetch product details
      fetchProduct();
    }
  }, [id]);

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories/list');
      setCategories(response.data || []);
    } catch (error) {
      console.error('Error fetching categories', error);
    }
  };

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/get/${id}`);
      const data = response.data.data || response.data;
      const catId = (data.category && typeof data.category === 'object') ? data.category._id : (data.category || '');
      const imgPath = data.imageUrl || data.image || null;
      setFormData({
        name: data.name || '',
        brand: data.brand || '',
        smellType: data.smellType || '',
        description: data.description || '',
        about: data.about || '',
        price: data.price || '',
        category: catId,
        volume: data.volume || '',
        stock: data.stock || '',
        image: imgPath
      });
      if (imgPath) {
        setImagePreview(getImageUrl(imgPath));
      }
    } catch (error) {
      console.error('Error fetching product', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size must be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setShowCropper(true); // Open cropper modal instead of setting immediately
      };
      reader.readAsDataURL(file);
    }
  };

  const getCroppedImg = (image, crop) => {
    const canvas = document.createElement('canvas');
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;
    canvas.width = crop.width;
    canvas.height = crop.height;
    const ctx = canvas.getContext('2d');

    ctx.drawImage(
      image,
      crop.x * scaleX,
      crop.y * scaleY,
      crop.width * scaleX,
      crop.height * scaleY,
      0,
      0,
      crop.width,
      crop.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return;
        blob.name = 'cropped.jpeg';
        resolve(new File([blob], 'cropped.jpeg', { type: 'image/jpeg' }));
      }, 'image/jpeg', 1);
    });
  };

  const handleCropComplete = async () => {
    let activeCrop = completedCrop;
    if (!activeCrop && imgRef.current) {
      const img = imgRef.current;
      const size = Math.min(img.width, img.height);
      const x = (img.width - size) / 2;
      const y = (img.height - size) / 2;
      activeCrop = {
        unit: 'px',
        x,
        y,
        width: size,
        height: size
      };
    }

    if (activeCrop?.width && activeCrop?.height && imgRef.current) {
      const croppedFile = await getCroppedImg(imgRef.current, activeCrop);
      setFormData({ ...formData, image: croppedFile });
      const previewUrl = URL.createObjectURL(croppedFile);
      setImagePreview(previewUrl);
      setShowCropper(false);
    } else {
      setShowCropper(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    const nameStr = formData.name ? formData.name.trim() : '';
    
    if (!nameStr) {
      toast.error('Product name cannot be empty or just spaces');
      return;
    }

    const emojiRegex = /(\p{Emoji_Presentation}|\p{Extended_Pictographic})/gu;
    if (emojiRegex.test(formData.name)) {
      toast.error('Product name cannot contain emojis');
      return;
    }

    if (!formData.price || !formData.category || !formData.brand || !formData.smellType) {
      toast.error('Please fill in all required fields');
      return;
    }
    
    if (formData.price <= 0) {
      toast.error('Price must be greater than zero');
      return;
    }

    try {
      const payload = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null) {
          if (key === 'image') {
            payload.append('images', formData[key]);
          } else {
            payload.append(key, formData[key]);
          }
        }
      });

      if (isEditMode) {
        await api.put(`/admin/products/update/${id}`, payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Product updated successfully!');
      } else {
        await api.post('/admin/products/create', payload, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Product added successfully!');
      }
      
      setTimeout(() => navigate('/admin/products'), 1000);
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Error saving product');
    }
  };

  return (
    <div>
      <div className="admin-page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button className="admin-icon-btn" onClick={() => navigate('/admin/products')}>
            <ArrowLeft size={20} />
          </button>
          <h1 className="admin-page-title">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
        </div>
      </div>

      <div className="admin-form-container">
        <form onSubmit={handleSubmit}>
          
          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">Product Name</label>
              <input type="text" name="name" className="admin-form-input" value={formData.name} onChange={handleChange} />
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Brand</label>
              <input type="text" name="brand" className="admin-form-input" value={formData.brand} onChange={handleChange} placeholder="e.g. 18Smell" />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Smell Type</label>
              <input type="text" name="smellType" className="admin-form-input" value={formData.smellType} onChange={handleChange} placeholder="e.g. Woody, Floral, Fresh" />
            </div>
          </div>

          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">Description</label>
              <textarea name="description" className="admin-textarea" value={formData.description} onChange={handleChange} />
            </div>
          </div>

          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">About Product</label>
              <textarea name="about" className="admin-textarea" value={formData.about} onChange={handleChange} placeholder="Detailed information about the product..." />
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Price ($)</label>
              <input type="number" name="price" className="admin-form-input" value={formData.price} onChange={handleChange} />
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Stock Quantity</label>
              <input type="number" name="stock" className="admin-form-input" value={formData.stock} onChange={handleChange} />
            </div>
          </div>

          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label className="admin-form-label">Category</label>
              <select name="category" className="admin-form-input" value={formData.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label">Volume (ml)</label>
              <input type="number" name="volume" className="admin-form-input" value={formData.volume} onChange={handleChange} />
            </div>
          </div>

          <div className="admin-form-grid full-width">
            <div className="admin-form-group">
              <label className="admin-form-label">Product Image</label>
              <label htmlFor="product-image-upload" className="admin-file-upload" style={{ display: 'block' }}>
                {imagePreview ? (
                  <div style={{ position: 'relative', display: 'inline-block' }}>
                    <img src={imagePreview} alt="Preview" style={{ height: '150px', borderRadius: '8px', objectFit: 'cover' }} />
                    <div style={{ marginTop: '10px', color: '#1a1a1a', fontWeight: '500', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                      <ImageIcon size={16} /> Change Image
                    </div>
                  </div>
                ) : (
                  <>
                    <UploadCloud size={32} color="#9ca3af" style={{ marginBottom: '10px' }} />
                    <p style={{ color: '#4b5563', fontSize: '14px', margin: 0 }}>Click to upload or drag and drop</p>
                    <p style={{ color: '#9ca3af', fontSize: '12px', marginTop: '5px' }}>SVG, PNG, JPG or GIF (max. 5MB)</p>
                  </>
                )}
                <input 
                  id="product-image-upload"
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageChange} 
                  style={{ display: 'none' }} 
                />
              </label>
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="button" className="admin-btn admin-btn-outline" onClick={() => navigate('/admin/products')}>Cancel</button>
            <button type="submit" className="admin-btn admin-btn-primary">
              {isEditMode ? 'Update Product' : 'Save Product'}
            </button>
          </div>

        </form>
      </div>

      {showCropper && (
        <div style={{position:'fixed', top:0, left:0, width:'100%', height:'100%', background:'rgba(0,0,0,0.8)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:1000}}>
          <div style={{background:'#fff', padding:'30px', borderRadius:'12px', maxWidth:'90%', maxHeight:'90%', overflow:'auto', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <h3 style={{marginBottom: '20px', fontSize: '20px', fontWeight: '600'}}>Crop Product Image</h3>
            <div style={{maxHeight: '60vh', overflow: 'hidden'}}>
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                aspect={1}
              >
                <img src={imagePreview} onLoad={(e) => imgRef.current = e.currentTarget} alt="Crop me" style={{maxHeight: '60vh', width: 'auto'}} />
              </ReactCrop>
            </div>
            <div style={{display:'flex', gap:'15px', marginTop:'25px', width: '100%', justifyContent: 'flex-end'}}>
              <button type="button" className="admin-btn admin-btn-outline" onClick={() => setShowCropper(false)}>Cancel</button>
              <button type="button" className="admin-btn admin-btn-primary" onClick={handleCropComplete}>Crop & Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductForm;
