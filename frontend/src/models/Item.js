class Item {
  constructor(id, type, title, description, seller, additionalInfo = {}) {
    // Validate type
    if (!['Item', 'Service'].includes(type)) {
      throw new Error('Item type must be either "Item" or "Service"');
    }

    this.id = id;
    this.type = type; // 'Item' or 'Service'
    this.title = title;
    this.description = description;
    this.datePosted = new Date();
    this.sold = false;
    this.seller = seller; // User class instance
    this.additionalInfo = additionalInfo; // For extra properties like condition, location, etc.
    this.images = []; // Array of image URLs or base64 strings
    this.thumbnail = null; // URL or base64 string of the selected thumbnail
  }

  // Get item type
  getType() {
    return this.type;
  }

  // Get item title
  getTitle() {
    return this.title;
  }

  // Get item description
  getDescription() {
    return this.description;
  }


  // Get date posted
  getDatePosted() {
    return this.datePosted;
  }

  // Check if item is sold
  isSold() {
    return this.sold;
  }

  // Get seller information
  getSeller() {
    return this.seller;
  }

  // Mark item as sold
  markAsSold() {
    this.sold = true;
  }

  // Mark item as available (unsold)
  markAsAvailable() {
    this.sold = false;
  }

  // Update item title
  updateTitle(newTitle) {
    this.title = newTitle;
  }

  // Update item description
  updateDescription(newDescription) {
    this.description = newDescription;
  }


  // Update additional info
  updateAdditionalInfo(newInfo) {
    this.additionalInfo = { ...this.additionalInfo, ...newInfo };
  }

  // Get additional info
  getAdditionalInfo() {
    return this.additionalInfo;
  }

  // Get images
  getImages() {
    return this.images;
  }

  // Add image
  addImage(imageUrl) {
    this.images.push(imageUrl);
  }

  // Remove image
  removeImage(imageUrl) {
    this.images = this.images.filter(img => img !== imageUrl);
    // If removed image was the thumbnail, clear thumbnail
    if (this.thumbnail === imageUrl) {
      this.thumbnail = null;
    }
  }

  // Set thumbnail
  setThumbnail(imageUrl) {
    if (this.images.includes(imageUrl)) {
      this.thumbnail = imageUrl;
    } else {
      throw new Error('Thumbnail must be one of the uploaded images');
    }
  }

  // Get thumbnail
  getThumbnail() {
    return this.thumbnail || (this.images.length > 0 ? this.images[0] : null);
  }

  // Clear all images
  clearImages() {
    this.images = [];
    this.thumbnail = null;
  }

  // Get formatted date posted
  getFormattedDatePosted() {
    return this.datePosted.toLocaleDateString();
  }

  // Get time since posted
  getTimeSincePosted() {
    const now = new Date();
    const diffInMs = now - this.datePosted;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return 'Posted today';
    } else if (diffInDays === 1) {
      return 'Posted yesterday';
    } else if (diffInDays < 7) {
      return `Posted ${diffInDays} days ago`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `Posted ${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else {
      const months = Math.floor(diffInDays / 30);
      return `Posted ${months} month${months > 1 ? 's' : ''} ago`;
    }
  }

  // Get item summary
  getSummary() {
    return {
      id: this.id,
      type: this.type,
      title: this.title,
      description: this.description,
      datePosted: this.datePosted,
      formattedDatePosted: this.getFormattedDatePosted(),
      timeSincePosted: this.getTimeSincePosted(),
      sold: this.sold,
      seller: this.seller ? this.seller.getProfile() : null,
      additionalInfo: this.additionalInfo,
      images: this.images,
      thumbnail: this.getThumbnail()
    };
  }

  // Check if item belongs to a specific user
  belongsTo(userId) {
    return this.seller && this.seller.id === userId;
  }

  // Validate item data
  static validateItemData(data) {
    const errors = [];
    
    if (!data.type || !['Item', 'Service'].includes(data.type)) {
      errors.push('Type must be either "Item" or "Service"');
    }
    
    if (!data.title || data.title.trim().length === 0) {
      errors.push('Title is required');
    } else if (data.title.trim().length < 3) {
      errors.push('Title must be at least 3 characters long');
    }
    
    if (!data.description || data.description.trim().length === 0) {
      errors.push('Description is required');
    }
    
    
    if (!data.seller) {
      errors.push('Seller is required');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  // Create item from data object
  static createFromData(data) {
    const validation = Item.validateItemData(data);
    if (!validation.isValid) {
      throw new Error(`Invalid item data: ${validation.errors.join(', ')}`);
    }
    
    return new Item(
      data.id,
      data.type,
      data.title,
      data.description,
      data.seller,
      data.additionalInfo || {}
    );
  }
}

export default Item;
