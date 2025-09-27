class Swap {
  constructor(id, requester, recipient, requestedItem, offeredItems, message = '', status = 'pending') {
    this.id = id;
    this.requester = requester; // User who initiated the swap
    this.recipient = recipient; // User who owns the requested item
    this.requestedItem = requestedItem; // Item being requested
    this.offeredItems = offeredItems; // Array of items offered in exchange
    this.message = message; // Optional message from requester
    this.status = status; // 'pending', 'accepted', 'rejected', 'completed', 'cancelled'
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  // Get swap ID
  getId() {
    return this.id;
  }

  // Get requester
  getRequester() {
    return this.requester;
  }

  // Get recipient
  getRecipient() {
    return this.recipient;
  }

  // Get requested item
  getRequestedItem() {
    return this.requestedItem;
  }

  // Get offered items
  getOfferedItems() {
    return this.offeredItems;
  }

  // Get message
  getMessage() {
    return this.message;
  }

  // Get status
  getStatus() {
    return this.status;
  }

  // Get creation date
  getCreatedAt() {
    return this.createdAt;
  }

  // Get last update date
  getUpdatedAt() {
    return this.updatedAt;
  }

  // Update status
  updateStatus(newStatus) {
    const validStatuses = ['pending', 'accepted', 'rejected', 'completed', 'cancelled'];
    if (validStatuses.includes(newStatus)) {
      this.status = newStatus;
      this.updatedAt = new Date();
      return true;
    }
    return false;
  }

  // Update message
  updateMessage(newMessage) {
    this.message = newMessage;
    this.updatedAt = new Date();
  }

  // Add offered item
  addOfferedItem(item) {
    if (!this.offeredItems.find(offered => offered.id === item.id)) {
      this.offeredItems.push(item);
      this.updatedAt = new Date();
      return true;
    }
    return false;
  }

  // Remove offered item
  removeOfferedItem(itemId) {
    const index = this.offeredItems.findIndex(item => item.id === itemId);
    if (index !== -1) {
      this.offeredItems.splice(index, 1);
      this.updatedAt = new Date();
      return true;
    }
    return false;
  }

  // Check if swap is pending
  isPending() {
    return this.status === 'pending';
  }

  // Check if swap is accepted
  isAccepted() {
    return this.status === 'accepted';
  }

  // Check if swap is rejected
  isRejected() {
    return this.status === 'rejected';
  }

  // Check if swap is completed
  isCompleted() {
    return this.status === 'completed';
  }

  // Check if swap is cancelled
  isCancelled() {
    return this.status === 'cancelled';
  }

  // Get formatted creation date
  getFormattedCreatedAt() {
    return this.createdAt.toLocaleDateString();
  }

  // Get time since created
  getTimeSinceCreated() {
    const now = new Date();
    const diffInMs = now - this.createdAt;
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return 'Today';
    } else if (diffInDays === 1) {
      return 'Yesterday';
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`;
    } else if (diffInDays < 30) {
      const weeks = Math.floor(diffInDays / 7);
      return `${weeks} week${weeks > 1 ? 's' : ''} ago`;
    } else {
      const months = Math.floor(diffInDays / 30);
      return `${months} month${months > 1 ? 's' : ''} ago`;
    }
  }

  // Get swap summary
  getSummary() {
    return {
      id: this.id,
      requester: this.requester ? this.requester.getProfile() : null,
      recipient: this.recipient ? this.recipient.getProfile() : null,
      requestedItem: this.requestedItem ? this.requestedItem.getSummary() : null,
      offeredItems: this.offeredItems.map(item => item.getSummary()),
      message: this.message,
      status: this.status,
      createdAt: this.createdAt,
      formattedCreatedAt: this.getFormattedCreatedAt(),
      timeSinceCreated: this.getTimeSinceCreated(),
      updatedAt: this.updatedAt
    };
  }

  // Validate swap data
  static validateSwapData(data) {
    const errors = [];
    
    if (!data.requester) {
      errors.push('Requester is required');
    }
    
    if (!data.recipient) {
      errors.push('Recipient is required');
    }
    
    if (!data.requestedItem) {
      errors.push('Requested item is required');
    }
    
    if (!data.offeredItems || data.offeredItems.length === 0) {
      errors.push('At least one offered item is required');
    }
    
    if (data.requester && data.recipient && data.requester.id === data.recipient.id) {
      errors.push('Cannot swap with yourself');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  // Create swap from data object
  static createFromData(data) {
    const validation = Swap.validateSwapData(data);
    if (!validation.isValid) {
      throw new Error(`Invalid swap data: ${validation.errors.join(', ')}`);
    }
    
    return new Swap(
      data.id,
      data.requester,
      data.recipient,
      data.requestedItem,
      data.offeredItems || [],
      data.message || '',
      data.status || 'pending'
    );
  }
}

export default Swap;
