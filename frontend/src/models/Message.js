class Message {
  constructor(id, sender, recipient, content, itemContext = null, messageType = 'inquiry') {
    this.id = id;
    this.sender = sender; // User who sent the message
    this.recipient = recipient; // User who receives the message
    this.content = content; // Message content
    this.itemContext = itemContext; // Item/service being discussed (optional)
    this.messageType = messageType; // 'inquiry', 'offer', 'response', 'general'
    this.timestamp = new Date();
    this.read = false;
    this.replied = false;
  }

  // Get message ID
  getId() {
    return this.id;
  }

  // Get sender
  getSender() {
    return this.sender;
  }

  // Get recipient
  getRecipient() {
    return this.recipient;
  }

  // Get message content
  getContent() {
    return this.content;
  }

  // Get item context
  getItemContext() {
    return this.itemContext;
  }

  // Get message type
  getMessageType() {
    return this.messageType;
  }

  // Get timestamp
  getTimestamp() {
    return this.timestamp;
  }

  // Check if message is read
  isRead() {
    return this.read;
  }

  // Check if message has been replied to
  isReplied() {
    return this.replied;
  }

  // Mark message as read
  markAsRead() {
    this.read = true;
  }

  // Mark message as replied
  markAsReplied() {
    this.replied = true;
  }

  // Update message content
  updateContent(newContent) {
    this.content = newContent;
  }

  // Get formatted timestamp
  getFormattedTimestamp() {
    return this.timestamp.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Get time since sent
  getTimeSinceSent() {
    const now = new Date();
    const diffInMs = now - this.timestamp;
    const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInMinutes < 1) {
      return 'Just now';
    } else if (diffInMinutes < 60) {
      return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    } else if (diffInDays < 7) {
      return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
    } else {
      return this.getFormattedTimestamp();
    }
  }

  // Get message summary
  getSummary() {
    return {
      id: this.id,
      sender: this.sender ? this.sender.getProfile() : null,
      recipient: this.recipient ? this.recipient.getProfile() : null,
      content: this.content,
      itemContext: this.itemContext ? this.itemContext.getSummary() : null,
      messageType: this.messageType,
      timestamp: this.timestamp,
      formattedTimestamp: this.getFormattedTimestamp(),
      timeSinceSent: this.getTimeSinceSent(),
      read: this.read,
      replied: this.replied
    };
  }

  // Validate message data
  static validateMessageData(data) {
    const errors = [];
    
    if (!data.sender) {
      errors.push('Sender is required');
    }
    
    if (!data.recipient) {
      errors.push('Recipient is required');
    }
    
    if (!data.content || data.content.trim().length === 0) {
      errors.push('Message content is required');
    }
    
    if (data.sender && data.recipient && data.sender.id === data.recipient.id) {
      errors.push('Cannot send message to yourself');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }

  // Create message from data object
  static createFromData(data) {
    const validation = Message.validateMessageData(data);
    if (!validation.isValid) {
      throw new Error(`Invalid message data: ${validation.errors.join(', ')}`);
    }
    
    return new Message(
      data.id,
      data.sender,
      data.recipient,
      data.content,
      data.itemContext || null,
      data.messageType || 'inquiry'
    );
  }
}

export default Message;
