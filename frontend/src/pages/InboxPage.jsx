import { useState, useEffect } from 'react';
import './InboxPage.css';

const InboxPage = ({ currentUser }) => {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('conversations'); // 'conversations' or 'compose'

  // Load user's conversations
  useEffect(() => {
    loadConversations();
  }, [currentUser]);

  const loadConversations = () => {
    setLoading(true);
    const userConversations = currentUser.getConversations();
    setConversations(userConversations);
    setLoading(false);
  };

  const handleSelectConversation = (conversation) => {
    setSelectedConversation(conversation);
    const conversationMessages = currentUser.getMessagesWithUser(conversation.userId);
    setMessages(conversationMessages);
    
    // Mark messages as read
    currentUser.markMessagesAsReadFromUser(conversation.userId);
    loadConversations(); // Refresh to update unread counts
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation) return;

    try {
      setLoading(true);
      
      // Send message
      currentUser.sendMessage(
        selectedConversation.user,
        newMessage.trim(),
        null, // No item context for now
        'inquiry'
      );
      
      // Clear input
      setNewMessage('');
      
      // Reload messages
      const updatedMessages = currentUser.getMessagesWithUser(selectedConversation.userId);
      setMessages(updatedMessages);
      
      // Reload conversations
      loadConversations();
      
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const handleStartNewConversation = (user) => {
    // In a real app, this would open a user selection modal
    alert(`Starting new conversation with ${user.username}. In a real app, this would open a user selection interface.`);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatTime = (date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading && conversations.length === 0) {
    return (
      <div className="inbox-page">
        <div className="loading">Loading conversations...</div>
      </div>
    );
  }

  return (
    <div className="inbox-page">
      <div className="page-header">
        <h1>Your Inbox</h1>
      </div>

      <div className="inbox-container">
        {/* Conversations List */}
        <div className="conversations-panel">
          <div className="conversations-header">
            <h2>Conversations</h2>
          </div>

          {conversations.length === 0 ? (
            <div className="empty-conversations">
              <div className="empty-icon">💬</div>
              <h3>No conversations yet</h3>
              <p>Start messaging other users about items you're interested in!</p>
            </div>
          ) : (
            <div className="conversations-list">
              {conversations.map((conversation) => (
                <div 
                  key={conversation.userId}
                  className={`conversation-item ${selectedConversation?.userId === conversation.userId ? 'active' : ''}`}
                  onClick={() => handleSelectConversation(conversation)}
                >
                  <div className="conversation-avatar">
                    <span className="avatar-text">
                      {conversation.user.username.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="conversation-content">
                    <div className="conversation-header">
                      <span className="conversation-user">{conversation.user.username}</span>
                      <span className="conversation-time">
                        {formatTime(conversation.lastActivity)}
                      </span>
                    </div>
                    
                    <div className="conversation-preview">
                      <span className="conversation-message">
                        {conversation.lastMessage.getContent()}
                      </span>
                      {conversation.unreadCount > 0 && (
                        <span className="unread-badge">{conversation.unreadCount}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="conversations-footer">
            <button 
              className="btn btn-primary new-message-btn"
              onClick={() => setActiveTab('compose')}
            >
              New Message
            </button>
          </div>
        </div>

        {/* Messages Panel */}
        <div className="messages-panel">
          {selectedConversation ? (
            <>
              <div className="messages-header">
                <div className="messages-user-info">
                  <span className="user-avatar">
                    {selectedConversation.user.username.charAt(0).toUpperCase()}
                  </span>
                  <div className="user-details">
                    <span className="user-name">{selectedConversation.user.username}</span>
                    <span className="user-status">Online</span>
                  </div>
                </div>
              </div>

              <div className="messages-list">
                {messages.map((message, index) => {
                  const isOwnMessage = message.getSender().id === currentUser.id;
                  return (
                    <div 
                      key={message.getId() || index}
                      className={`message-item ${isOwnMessage ? 'own' : 'other'}`}
                    >
                      <div className="message-content">
                        <div className="message-text">{message.getContent()}</div>
                        <div className="message-time">
                          {formatTime(message.getTimestamp())}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form className="message-compose" onSubmit={handleSendMessage}>
                <div className="compose-input">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    disabled={loading}
                  />
                  <button 
                    type="submit" 
                    className="send-btn"
                    disabled={!newMessage.trim() || loading}
                  >
                    Send
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="no-conversation">
              <div className="empty-icon">📩</div>
              <h3>Select a conversation</h3>
              <p>Choose a conversation from the list to start messaging</p>
            </div>
          )}
        </div>
      </div>

      {/* Compose New Message Modal */}
      {activeTab === 'compose' && (
        <div className="compose-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Compose New Message</h3>
              <button 
                className="close-btn"
                onClick={() => setActiveTab('conversations')}
              >
                ×
              </button>
            </div>
            
            <div className="modal-body">
              <p>In a real application, this would show:</p>
              <ul>
                <li>User search and selection</li>
                <li>Item context selection (if messaging about a specific item)</li>
                <li>Message type selection (inquiry, offer, etc.)</li>
                <li>Message composition interface</li>
              </ul>
              
              <div className="demo-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setActiveTab('conversations')}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InboxPage;
