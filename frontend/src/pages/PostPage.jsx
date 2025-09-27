import { useState } from 'react';
import { User, Item } from '../models';
import './PostPage.css';

const PostPage = ({ currentUser, onItemPosted }) => {
  const [formData, setFormData] = useState({
    type: 'Item',
    title: '',
    description: '',
    additionalInfo: {
      condition: '',
      location: '',
      tags: []
    },
    images: [],
    thumbnail: null
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('additionalInfo.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        additionalInfo: {
          ...prev.additionalInfo,
          [field]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleTagInputChange = (e) => {
    setTagInput(e.target.value);
  };

  const handleTagKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !formData.additionalInfo.tags.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        additionalInfo: {
          ...prev.additionalInfo,
          tags: [...prev.additionalInfo.tags, tag]
        }
      }));
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      additionalInfo: {
        ...prev.additionalInfo,
        tags: prev.additionalInfo.tags.filter(tag => tag !== tagToRemove)
      }
    }));
  };

  // Image handling functions
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const maxImages = 5;
    
    if (formData.images.length + files.length > maxImages) {
      setErrors(prev => ({
        ...prev,
        images: `Maximum ${maxImages} images allowed`
      }));
      return;
    }

    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const imageDataUrl = event.target.result;
          setFormData(prev => ({
            ...prev,
            images: [...prev.images, imageDataUrl]
          }));
          
          // Set first image as thumbnail if no thumbnail is selected
          if (!prev.thumbnail) {
            setFormData(prev => ({
              ...prev,
              thumbnail: imageDataUrl
            }));
          }
        };
        reader.readAsDataURL(file);
      }
    });

    // Clear the input
    e.target.value = '';
  };

  const removeImage = (imageToRemove) => {
    setFormData(prev => {
      const newImages = prev.images.filter(img => img !== imageToRemove);
      const newThumbnail = prev.thumbnail === imageToRemove ? 
        (newImages.length > 0 ? newImages[0] : null) : 
        prev.thumbnail;
      
      return {
        ...prev,
        images: newImages,
        thumbnail: newThumbnail
      };
    });
  };

  const setThumbnail = (imageUrl) => {
    setFormData(prev => ({
      ...prev,
      thumbnail: imageUrl
    }));
  };

  // Auto-crop image to consistent size
  const cropImage = (imageUrl, targetWidth = 400, targetHeight = 300) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        // Calculate crop dimensions to maintain aspect ratio
        const aspectRatio = img.width / img.height;
        const targetAspectRatio = targetWidth / targetHeight;
        
        let sourceX = 0, sourceY = 0, sourceWidth = img.width, sourceHeight = img.height;
        
        if (aspectRatio > targetAspectRatio) {
          // Image is wider than target, crop width
          sourceWidth = img.height * targetAspectRatio;
          sourceX = (img.width - sourceWidth) / 2;
        } else {
          // Image is taller than target, crop height
          sourceHeight = img.width / targetAspectRatio;
          sourceY = (img.height - sourceHeight) / 2;
        }
        
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        
        ctx.drawImage(
          img,
          sourceX, sourceY, sourceWidth, sourceHeight,
          0, 0, targetWidth, targetHeight
        );
        
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.src = imageUrl;
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters long';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters long';
    }


    if (formData.type === 'Item' && !formData.additionalInfo.condition) {
      newErrors.condition = 'Condition is required for items';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(false);

    try {
      // Create new item
      const newItem = new Item(
        Date.now().toString(), // Simple ID generation
        formData.type,
        formData.title.trim(),
        formData.description.trim(),
        currentUser,
        formData.additionalInfo
      );

      // Add images to the item
      formData.images.forEach(imageUrl => {
        newItem.addImage(imageUrl);
      });

      // Set thumbnail if one is selected
      if (formData.thumbnail) {
        newItem.setThumbnail(formData.thumbnail);
      }

      // Add item to user's listings
      currentUser.addListedItem(newItem);

      // Call callback to update parent component
      if (onItemPosted) {
        onItemPosted(newItem);
      }

      // Reset form
      setFormData({
        type: 'Item',
        title: '',
        description: '',
        additionalInfo: {
          condition: '',
          location: '',
          tags: []
        },
        images: [],
        thumbnail: null
      });
      setTagInput('');

      setSubmitSuccess(true);
      
      // Hide success message after 3 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 3000);

    } catch (error) {
      console.error('Error creating listing:', error);
      setErrors({ submit: 'Failed to create listing. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({
      type: 'Item',
      title: '',
      description: '',
      additionalInfo: {
        condition: '',
        location: '',
        tags: []
      },
      images: [],
      thumbnail: null
    });
    setTagInput('');
    setErrors({});
    setSubmitSuccess(false);
  };

  // Calculate statistics
  const getMonthlyStats = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthlySwaps = currentUser.getSwapHistory().filter(swap => {
      const swapDate = new Date(swap.completedAt);
      return swapDate.getMonth() === currentMonth && swapDate.getFullYear() === currentYear;
    });

    const itemsSwapped = monthlySwaps.filter(swap => swap.itemType === 'Item').length;
    const servicesSwapped = monthlySwaps.filter(swap => swap.itemType === 'Service').length;
    const totalSwaps = currentUser.getSwapHistory().length;

    return {
      itemsSwapped,
      servicesSwapped,
      totalSwaps
    };
  };

  const stats = getMonthlyStats();

  return (
    <div className="post-page">
      <div className="post-container">
        <div className="post-layout">
          {/* Left Column - Instructions */}
          <div className="instructions-column">
            <h2 className="instructions-title">How to Create a Listing</h2>
            <div className="instructions-content">
              <div className="instruction-step">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h3>Choose Your Listing Type</h3>
                </div>
              </div>
              
              <div className="instruction-step">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h3>Title</h3>
                </div>
              </div>
              
              <div className="instruction-step">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h3>Describe your item/service</h3>
                </div>
              </div>
              
              <div className="instruction-step">
                <div className="step-number">4</div>
                <div className="step-content">
                  <h3>Additional details</h3>
                </div>
              </div>
              
              <div className="instruction-step">
                <div className="step-number">5</div>
                <div className="step-content">
                  <h3>Post Your Listing</h3>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="form-column">
            <h1 className="post-title">Welcome to Your Listing</h1>
            
            {/* Statistics */}
            <div className="stats-section">
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-number">{stats.itemsSwapped}</div>
                  <div className="stat-label">Items Swapped This Month</div>
                </div>
                <div className="stat-card">
                  <div className="stat-number">{stats.servicesSwapped}</div>
                  <div className="stat-label">Services Swapped This Month</div>
                </div>
                <div className="stat-card stat-card-highlight">
                  <div className="stat-number">{stats.totalSwaps}</div>
                  <div className="stat-label">Total Swaps</div>
                </div>
              </div>
            </div>
            
            {submitSuccess && (
              <div className="success-message">
                ✅ Your listing has been posted successfully!
              </div>
            )}

            <form onSubmit={handleSubmit} className="post-form">
          {/* Listing Type */}
          <div className="form-group">
            <label htmlFor="type" className="form-label">
              Listing Type *
            </label>
            <select
              id="type"
              name="type"
              value={formData.type}
              onChange={handleInputChange}
              className="form-select"
            >
              <option value="Item">Item</option>
              <option value="Service">Service</option>
            </select>
          </div>

          {/* Title */}
          <div className="form-group">
            <label htmlFor="title" className="form-label">
              Title *
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter a descriptive title for your listing..."
              className={`form-input ${errors.title ? 'error' : ''}`}
            />
            {errors.title && (
              <span className="error-message">{errors.title}</span>
            )}
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your item or service in detail..."
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              rows="4"
            />
            {errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
          </div>

          {/* Images Upload */}
          <div className="form-group">
            <label htmlFor="images" className="form-label">
              Images
            </label>
            <div className="image-upload-container">
              <input
                type="file"
                id="images"
                name="images"
                accept="image/*"
                multiple
                onChange={handleImageUpload}
                className="image-upload-input"
              />
              <label htmlFor="images" className="image-upload-label">
                <span className="upload-icon">📷</span>
                <span className="upload-text">Upload Images (Max 5)</span>
              </label>
              {errors.images && (
                <span className="error-message">{errors.images}</span>
              )}
            </div>
            
            {/* Image Preview and Thumbnail Selection */}
            {formData.images.length > 0 && (
              <div className="image-preview-container">
                <h4 className="preview-title">Uploaded Images</h4>
                <div className="image-grid">
                  {formData.images.map((imageUrl, index) => (
                    <div key={index} className="image-preview-item">
                      <img
                        src={imageUrl}
                        alt={`Preview ${index + 1}`}
                        className="preview-image"
                      />
                      <div className="image-actions">
                        <button
                          type="button"
                          onClick={() => setThumbnail(imageUrl)}
                          className={`thumbnail-btn ${formData.thumbnail === imageUrl ? 'active' : ''}`}
                        >
                          {formData.thumbnail === imageUrl ? '✓ Thumbnail' : 'Set Thumbnail'}
                        </button>
                        <button
                          type="button"
                          onClick={() => removeImage(imageUrl)}
                          className="remove-btn"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>


          {/* Additional Info - Condition (for Items) */}
          {formData.type === 'Item' && (
            <div className="form-group">
              <label htmlFor="condition" className="form-label">
                Condition *
              </label>
              <select
                id="condition"
                name="additionalInfo.condition"
                value={formData.additionalInfo.condition}
                onChange={handleInputChange}
                className={`form-select ${errors.condition ? 'error' : ''}`}
              >
                <option value="">Select condition</option>
                <option value="New">New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Poor">Poor</option>
              </select>
              {errors.condition && (
                <span className="error-message">{errors.condition}</span>
              )}
            </div>
          )}

          {/* Additional Info - Tags */}
          <div className="form-group">
            <label htmlFor="tags" className="form-label">
              Tags
            </label>
            <div className="tags-container">
              <div className="tags-display">
                {formData.additionalInfo.tags.map((tag, index) => (
                  <span key={index} className="tag-chip">
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="tag-remove"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                id="tags"
                value={tagInput}
                onChange={handleTagInputChange}
                onKeyPress={handleTagKeyPress}
                placeholder="Type a tag and press Enter (e.g., Electronics, Furniture, Tutoring)"
                className="form-input"
              />
            </div>
          </div>

          {/* Additional Info - Location */}
          <div className="form-group">
            <label htmlFor="location" className="form-label">
              Location
            </label>
            <input
              type="text"
              id="location"
              name="additionalInfo.location"
              value={formData.additionalInfo.location}
              onChange={handleInputChange}
              placeholder="City, State or General area"
              className="form-input"
            />
          </div>

          {/* Error message for submit */}
          {errors.submit && (
            <div className="error-message submit-error">{errors.submit}</div>
          )}

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              onClick={resetForm}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Reset
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Posting...' : 'Post Listing'}
            </button>
          </div>
        </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostPage;
