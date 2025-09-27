import { useState, useEffect } from 'react';
import './SwapRequestsPage.css';

const SwapRequestsPage = ({ currentUser }) => {
  const [receivedRequests, setReceivedRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('received'); // 'received' or 'sent'

  // Load user's swap requests
  useEffect(() => {
    loadSwapRequests();
  }, [currentUser]);

  const loadSwapRequests = () => {
    setLoading(true);
    
    // Get received and sent swap requests
    const received = currentUser.getReceivedSwapRequests();
    const sent = currentUser.getSentSwapRequests();
    
    setReceivedRequests(received);
    setSentRequests(sent);
    setLoading(false);
  };

  const handleAcceptRequest = async (requestId) => {
    if (!confirm('Are you sure you want to accept this swap request?')) {
      return;
    }

    try {
      setLoading(true);
      
      // Find the request
      const request = receivedRequests.find(req => req.getId() === requestId);
      if (!request) {
        alert('Request not found');
        return;
      }

      // Update request status to accepted
      const success = request.updateStatus('accepted');
      if (!success) {
        alert('Failed to accept request');
        return;
      }

      // Move from received requests to active swaps
      currentUser.removeReceivedSwapRequest(requestId);
      currentUser.addActiveSwap(request);
      
      // Also add to the requester's active swaps
      request.getRequester().addActiveSwap(request);
      
      // Reload requests to reflect changes
      loadSwapRequests();
      
      alert('Swap request accepted! The swap is now active.');
    } catch (error) {
      console.error('Error accepting request:', error);
      alert('Failed to accept request');
    } finally {
      setLoading(false);
    }
  };

  const handleRejectRequest = async (requestId) => {
    if (!confirm('Are you sure you want to reject this swap request?')) {
      return;
    }

    try {
      setLoading(true);
      
      const request = receivedRequests.find(req => req.getId() === requestId);
      if (!request) {
        alert('Request not found');
        return;
      }

      // Update request status to rejected
      request.updateStatus('rejected');
      
      // Remove from received requests
      currentUser.removeReceivedSwapRequest(requestId);
      
      // Reload requests
      loadSwapRequests();
      
      alert('Swap request rejected');
    } catch (error) {
      console.error('Error rejecting request:', error);
      alert('Failed to reject request');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSentRequest = async (requestId) => {
    if (!confirm('Are you sure you want to cancel this swap request?')) {
      return;
    }

    try {
      setLoading(true);
      
      const request = sentRequests.find(req => req.getId() === requestId);
      if (!request) {
        alert('Request not found');
        return;
      }

      // Update request status to cancelled
      request.updateStatus('cancelled');
      
      // Remove from sent requests
      currentUser.removeSentSwapRequest(requestId);
      
      // Also remove from recipient's received requests
      request.getRecipient().removeReceivedSwapRequest(requestId);
      
      // Reload requests
      loadSwapRequests();
      
      alert('Swap request cancelled');
    } catch (error) {
      console.error('Error cancelling request:', error);
      alert('Failed to cancel request');
    } finally {
      setLoading(false);
    }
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#d4a574';
      case 'accepted': return '#8fbc8f';
      case 'rejected': return '#a67c7c';
      case 'cancelled': return '#6b7280';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'accepted': return 'Accepted';
      case 'rejected': return 'Rejected';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const renderRequestCard = (request, isReceived = true) => (
    <div key={request.getId()} className="request-card">
      <div className="request-header">
        <div className="request-status">
          <span 
            className="status-badge"
            style={{ backgroundColor: getStatusColor(request.getStatus()) }}
          >
            {getStatusText(request.getStatus())}
          </span>
        </div>
        <div className="request-date">
          {formatDate(request.getCreatedAt())}
        </div>
      </div>

      <div className="request-content">
        <div className="request-direction">
          <div className="request-item">
            <h4>{isReceived ? 'They want your:' : 'You want their:'}</h4>
            <div className="items-list">
              <div className="item-summary">
                <span className="item-name">{request.getRequestedItem().getTitle()}</span>
                <span className="item-category">{request.getRequestedItem().getType()}</span>
              </div>
            </div>
          </div>

          <div className="request-arrow">⇄</div>

          <div className="request-item">
            <h4>{isReceived ? 'They offer:' : 'You offer:'}</h4>
            <div className="items-list">
              {request.getOfferedItems().map((item, index) => (
                <div key={index} className="item-summary">
                  <span className="item-name">{item.getTitle()}</span>
                  <span className="item-category">{item.getType()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="request-parties">
          <div className="party-info">
            <strong>From:</strong> {request.getRequester().username}
          </div>
          <div className="party-info">
            <strong>To:</strong> {request.getRecipient().username}
          </div>
          {request.getMessage() && (
            <div className="request-message">
              <strong>Message:</strong> {request.getMessage()}
            </div>
          )}
        </div>
      </div>

      <div className="request-actions">
        {isReceived && request.getStatus() === 'pending' && (
          <>
            <button 
              className="btn btn-success"
              onClick={() => handleAcceptRequest(request.getId())}
              disabled={loading}
            >
              Accept
            </button>
            <button 
              className="btn btn-danger"
              onClick={() => handleRejectRequest(request.getId())}
              disabled={loading}
            >
              Reject
            </button>
          </>
        )}
        {!isReceived && request.getStatus() === 'pending' && (
          <button 
            className="btn btn-secondary"
            onClick={() => handleCancelSentRequest(request.getId())}
            disabled={loading}
          >
            Cancel Request
          </button>
        )}
        {request.getStatus() === 'accepted' && (
          <div className="accepted-info">
            <span className="accepted-badge">✓ Accepted - Check Active Swaps</span>
          </div>
        )}
        {request.getStatus() === 'rejected' && (
          <div className="rejected-info">
            <span className="rejected-badge">✗ Rejected</span>
          </div>
        )}
        {request.getStatus() === 'cancelled' && (
          <div className="cancelled-info">
            <span className="cancelled-badge">⊘ Cancelled</span>
          </div>
        )}
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="swap-requests-page">
        <div className="loading">Loading swap requests...</div>
      </div>
    );
  }

  const currentRequests = activeTab === 'received' ? receivedRequests : sentRequests;
  const pendingCount = activeTab === 'received' 
    ? receivedRequests.filter(r => r.getStatus() === 'pending').length
    : sentRequests.filter(r => r.getStatus() === 'pending').length;

  return (
    <div className="swap-requests-page">
      <div className="page-header">
        <h1>Swap Requests</h1>
        <p>Manage incoming and outgoing swap requests</p>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        <button 
          className={`tab-button ${activeTab === 'received' ? 'active' : ''}`}
          onClick={() => setActiveTab('received')}
        >
          Received Requests ({receivedRequests.length})
          {pendingCount > 0 && activeTab === 'received' && (
            <span className="pending-badge">{pendingCount} pending</span>
          )}
        </button>
        <button 
          className={`tab-button ${activeTab === 'sent' ? 'active' : ''}`}
          onClick={() => setActiveTab('sent')}
        >
          Sent Requests ({sentRequests.length})
        </button>
      </div>

      {/* Requests Section */}
      <div className="requests-section">
        {currentRequests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              {activeTab === 'received' ? '📥' : '📤'}
            </div>
            <h3>
              {activeTab === 'received' 
                ? 'No received requests' 
                : 'No sent requests'
              }
            </h3>
            <p>
              {activeTab === 'received' 
                ? 'You haven\'t received any swap requests yet.' 
                : 'You haven\'t sent any swap requests yet.'
              }
            </p>
            {activeTab === 'received' && (
              <p>Share your listings to start receiving requests!</p>
            )}
            {activeTab === 'sent' && (
              <p>Browse the marketplace to find items you want to swap for!</p>
            )}
          </div>
        ) : (
          <div className="requests-grid">
            {currentRequests.map((request) => renderRequestCard(request, activeTab === 'received'))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {(receivedRequests.length > 0 || sentRequests.length > 0) && (
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-number">{receivedRequests.length}</span>
            <span className="stat-label">Received</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{sentRequests.length}</span>
            <span className="stat-label">Sent</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{receivedRequests.filter(r => r.getStatus() === 'pending').length}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{receivedRequests.filter(r => r.getStatus() === 'accepted').length}</span>
            <span className="stat-label">Accepted</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SwapRequestsPage;
