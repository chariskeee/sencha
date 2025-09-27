import Item from './Item.js';
import Message from './Message.js';

class User {
  constructor(id, username, email, profileInfo = {}) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.profileInfo = profileInfo;
    
    // Collections to track user's data
    this.listedItems = []; // Items posted to user's listing
    this.archivedItems = []; // Archived items
    this.swapHistory = []; // History of completed swaps
    this.activeSwaps = []; // Currently active swaps
    this.savedItems = []; // Items saved by the user
    this.receivedSwapRequests = []; // Swap requests received from other users
    this.sentSwapRequests = []; // Swap requests sent to other users
    this.receivedMessages = []; // Messages received from other users
    this.sentMessages = []; // Messages sent to other users
    this.conversations = []; // Active conversations with other users
  }

  // Add an item to the user's listings
  addListedItem(item) {
    if (item instanceof Item) {
      this.listedItems.push(item);
      return true;
    }
    return false;
  }

  // Remove an item from listings
  removeListedItem(itemId) {
    const index = this.listedItems.findIndex(item => item.id === itemId);
    if (index !== -1) {
      this.listedItems.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get all listed items
  getListedItems() {
    return this.listedItems;
  }

  // Get active listed items (not sold)
  getActiveListedItems() {
    return this.listedItems.filter(item => !item.sold);
  }

  // Get sold listed items
  getSoldListedItems() {
    return this.listedItems.filter(item => item.sold);
  }

  // Archive an item
  archiveItem(itemId) {
    const index = this.listedItems.findIndex(item => item.id === itemId);
    if (index !== -1) {
      const item = this.listedItems.splice(index, 1)[0];
      this.archivedItems.push(item);
      return true;
    }
    return false;
  }

  // Unarchive an item
  unarchiveItem(itemId) {
    const index = this.archivedItems.findIndex(item => item.id === itemId);
    if (index !== -1) {
      const item = this.archivedItems.splice(index, 1)[0];
      this.listedItems.push(item);
      return true;
    }
    return false;
  }

  // Get archived items
  getArchivedItems() {
    return this.archivedItems;
  }

  // Add a completed swap to history
  addSwapToHistory(swap) {
    this.swapHistory.push({
      ...swap,
      completedAt: new Date()
    });
  }

  // Get swap history
  getSwapHistory() {
    return this.swapHistory;
  }

  // Add an active swap
  addActiveSwap(swap) {
    this.activeSwaps.push(swap);
  }

  // Remove an active swap (when completed)
  removeActiveSwap(swapId) {
    const index = this.activeSwaps.findIndex(swap => swap.id === swapId);
    if (index !== -1) {
      const completedSwap = this.activeSwaps.splice(index, 1)[0];
      this.addSwapToHistory(completedSwap);
      return completedSwap;
    }
    return null;
  }

  // Get active swaps
  getActiveSwaps() {
    return this.activeSwaps;
  }

  // Save an item
  saveItem(item) {
    if (item instanceof Item && !this.savedItems.find(saved => saved.id === item.id)) {
      this.savedItems.push(item);
      return true;
    }
    return false;
  }

  // Remove a saved item
  removeSavedItem(itemId) {
    const index = this.savedItems.findIndex(item => item.id === itemId);
    if (index !== -1) {
      this.savedItems.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get saved items
  getSavedItems() {
    return this.savedItems;
  }

  // Add received swap request
  addReceivedSwapRequest(swapRequest) {
    this.receivedSwapRequests.push(swapRequest);
  }

  // Remove received swap request
  removeReceivedSwapRequest(swapId) {
    const index = this.receivedSwapRequests.findIndex(swap => swap.id === swapId);
    if (index !== -1) {
      this.receivedSwapRequests.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get received swap requests
  getReceivedSwapRequests() {
    return this.receivedSwapRequests;
  }

  // Get pending received swap requests
  getPendingReceivedSwapRequests() {
    return this.receivedSwapRequests.filter(swap => swap.isPending());
  }

  // Add sent swap request
  addSentSwapRequest(swapRequest) {
    this.sentSwapRequests.push(swapRequest);
  }

  // Remove sent swap request
  removeSentSwapRequest(swapId) {
    const index = this.sentSwapRequests.findIndex(swap => swap.id === swapId);
    if (index !== -1) {
      this.sentSwapRequests.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get sent swap requests
  getSentSwapRequests() {
    return this.sentSwapRequests;
  }

  // Get pending sent swap requests
  getPendingSentSwapRequests() {
    return this.sentSwapRequests.filter(swap => swap.isPending());
  }

  // Check if an item is saved
  isItemSaved(itemId) {
    return this.savedItems.some(item => item.id === itemId);
  }

  // Get user statistics
  getStats() {
    return {
      totalListedItems: this.listedItems.length,
      activeListedItems: this.getActiveListedItems().length,
      soldListedItems: this.getSoldListedItems().length,
      archivedItems: this.archivedItems.length,
      completedSwaps: this.swapHistory.length,
      activeSwaps: this.activeSwaps.length,
      savedItems: this.savedItems.length,
      receivedSwapRequests: this.receivedSwapRequests.length,
      sentSwapRequests: this.sentSwapRequests.length,
      pendingReceivedSwapRequests: this.getPendingReceivedSwapRequests().length,
      pendingSentSwapRequests: this.getPendingSentSwapRequests().length
    };
  }

  // Update user profile information
  updateProfile(profileData) {
    this.profileInfo = { ...this.profileInfo, ...profileData };
  }

  // Add received message
  addReceivedMessage(message) {
    if (message instanceof Message) {
      this.receivedMessages.push(message);
      this.updateConversation(message);
      return true;
    }
    return false;
  }

  // Remove received message
  removeReceivedMessage(messageId) {
    const index = this.receivedMessages.findIndex(msg => msg.id === messageId);
    if (index !== -1) {
      this.receivedMessages.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get received messages
  getReceivedMessages() {
    return this.receivedMessages;
  }

  // Get unread received messages
  getUnreadMessages() {
    return this.receivedMessages.filter(msg => !msg.isRead());
  }

  // Add sent message
  addSentMessage(message) {
    if (message instanceof Message) {
      this.sentMessages.push(message);
      this.updateConversation(message);
      return true;
    }
    return false;
  }

  // Remove sent message
  removeSentMessage(messageId) {
    const index = this.sentMessages.findIndex(msg => msg.id === messageId);
    if (index !== -1) {
      this.sentMessages.splice(index, 1);
      return true;
    }
    return false;
  }

  // Get sent messages
  getSentMessages() {
    return this.sentMessages;
  }

  // Update conversation with a user
  updateConversation(message) {
    const otherUserId = message.getSender().id === this.id ? message.getRecipient().id : message.getSender().id;
    const existingConversation = this.conversations.find(conv => conv.userId === otherUserId);
    
    if (existingConversation) {
      existingConversation.lastMessage = message;
      existingConversation.lastActivity = message.getTimestamp();
      existingConversation.unreadCount = this.getUnreadMessages().filter(msg => 
        msg.getSender().id === otherUserId
      ).length;
    } else {
      this.conversations.push({
        userId: otherUserId,
        user: message.getSender().id === this.id ? message.getRecipient() : message.getSender(),
        lastMessage: message,
        lastActivity: message.getTimestamp(),
        unreadCount: message.getSender().id === this.id ? 0 : 1
      });
    }
  }

  // Get conversations
  getConversations() {
    return this.conversations.sort((a, b) => new Date(b.lastActivity) - new Date(a.lastActivity));
  }

  // Get conversation with a specific user
  getConversationWithUser(userId) {
    return this.conversations.find(conv => conv.userId === userId);
  }

  // Get messages with a specific user
  getMessagesWithUser(userId) {
    const sentToUser = this.sentMessages.filter(msg => msg.getRecipient().id === userId);
    const receivedFromUser = this.receivedMessages.filter(msg => msg.getSender().id === userId);
    
    return [...sentToUser, ...receivedFromUser].sort((a, b) => new Date(a.getTimestamp()) - new Date(b.getTimestamp()));
  }

  // Mark messages as read from a specific user
  markMessagesAsReadFromUser(userId) {
    this.receivedMessages
      .filter(msg => msg.getSender().id === userId)
      .forEach(msg => msg.markAsRead());
    
    // Update conversation unread count
    const conversation = this.getConversationWithUser(userId);
    if (conversation) {
      conversation.unreadCount = 0;
    }
  }

  // Send message to another user
  sendMessage(recipient, content, itemContext = null, messageType = 'inquiry') {
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const message = new Message(messageId, this, recipient, content, itemContext, messageType);
    
    this.addSentMessage(message);
    recipient.addReceivedMessage(message);
    
    return message;
  }

  // Get user profile
  getProfile() {
    return {
      id: this.id,
      username: this.username,
      email: this.email,
      profileInfo: this.profileInfo,
      stats: this.getStats()
    };
  }
}

export default User;
