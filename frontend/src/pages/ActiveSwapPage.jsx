import { useState, useEffect } from 'react';
import Swap from '../models/Swap';
import './ActiveSwapPage.css';

const ActiveSwapPage = ({ currentUser }) => {
  const [activeSwaps, setActiveSwaps] = useState([]);
  const [recentSuccessfulSwaps, setRecentSuccessfulSwaps] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load user's active swaps and recent successful swaps
  useEffect(() => {
    loadSwaps();
  }, [currentUser]);

  const loadSwaps = () => {
    setLoading(true);
    
    // Get active swaps (pending, accepted status)
    const userActiveSwaps = currentUser.getActiveSwaps();
    const inProgressSwaps = userActiveSwaps.filter(swap => 
      swap.getStatus() === 'pending' || swap.getStatus() === 'accepted'
    );
    
    // Get recent successful swaps (last 10)
    const userSwapHistory = currentUser.getSwapHistory();
    const recentSwaps = userSwapHistory
      .filter(swap => swap.status === 'completed')
      .sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt))
      .slice(0, 10);

    setActiveSwaps(inProgressSwaps);
    setRecentSuccessfulSwaps(recentSwaps);
    setLoading(false);
  };

  const handleMarkSuccessful = async (swapId) => {
    try {
      setLoading(true);
      
      // Find the swap
      const swap = activeSwaps.find(s => s.getId() === swapId);
      if (!swap) {
        alert('Swap not found');
        return;
      }

      // Update swap status to completed
      const success = swap.updateStatus('completed');
      if (!success) {
        alert('Failed to update swap status');
        return;
      }

      // Remove from active swaps and add to history for both users
      const completedSwap = currentUser.removeActiveSwap(swapId);
      if (completedSwap) {
        // If this user is the requester, also update the recipient's data
        if (currentUser.id === swap.getRequester().id) {
          // In a real app, this would be handled by the backend
          // For now, we'll simulate updating the recipient's data
          console.log('Updating recipient swap history:', swap.getRecipient().id);
        } else {
          // If this user is the recipient, update the requester's data
          console.log('Updating requester swap history:', swap.getRequester().id);
        }
      }

      // Reload swaps to reflect changes
      loadSwaps();
      
      alert('Swap marked as successful!');
    } catch (error) {
      console.error('Error marking swap as successful:', error);
      alert('Failed to mark swap as successful');
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSwap = async (swapId) => {
    if (!confirm('Are you sure you want to cancel this swap?')) {
      return;
    }

    try {
      setLoading(true);
      
      const swap = activeSwaps.find(s => s.getId() === swapId);
      if (!swap) {
        alert('Swap not found');
        return;
      }

      // Update swap status to cancelled
      swap.updateStatus('cancelled');
      
      // Remove from active swaps
      currentUser.removeActiveSwap(swapId);
      
      // Reload swaps
      loadSwaps();
      
      alert('Swap cancelled');
    } catch (error) {
      console.error('Error cancelling swap:', error);
      alert('Failed to cancel swap');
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
      case 'completed': return '#6b8e6b';
      case 'cancelled': return '#a67c7c';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Pending';
      case 'accepted': return 'Accepted';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="active-swap-page">
        <div className="loading">Loading swaps...</div>
      </div>
    );
  }

  return (
    <div className="active-swap-page">
      <div className="page-header">
        <h1>Active Swaps</h1>
        <p>Manage your ongoing swaps and view recent successful exchanges</p>
      </div>

      {/* Active Swaps Section */}
      <div className="swaps-section">
        <h2>Swaps in Progress</h2>
        {activeSwaps.length === 0 ? (
          <div className="empty-state">
            <p>No active swaps at the moment.</p>
            <p>Start browsing the marketplace to find items to swap!</p>
          </div>
        ) : (
          <div className="swaps-grid">
            {activeSwaps.map((swap) => (
              <div key={swap.getId()} className="swap-card">
                <div className="swap-header">
                  <div className="swap-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(swap.getStatus()) }}
                    >
                      {getStatusText(swap.getStatus())}
                    </span>
                  </div>
                  <div className="swap-date">
                    {formatDate(swap.getCreatedAt())}
                  </div>
                </div>

                <div className="swap-content">
                  <div className="swap-direction">
                    <div className="swap-item">
                      <h4>You're offering:</h4>
                      <div className="items-list">
                        {swap.getOfferedItems().map((item, index) => (
                          <div key={index} className="item-summary">
                            <span className="item-name">{item.getTitle()}</span>
                            <span className="item-category">{item.getType()}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="swap-arrow">⇄</div>

                    <div className="swap-item">
                      <h4>You're requesting:</h4>
                      <div className="items-list">
                        <div className="item-summary">
                          <span className="item-name">{swap.getRequestedItem().getTitle()}</span>
                          <span className="item-category">{swap.getRequestedItem().getType()}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="swap-parties">
                    <div className="party-info">
                      <strong>With:</strong> {swap.getRecipient().username}
                    </div>
                    {swap.getMessage() && (
                      <div className="swap-message">
                        <strong>Message:</strong> {swap.getMessage()}
                      </div>
                    )}
                  </div>
                </div>

                <div className="swap-actions">
                  {swap.getStatus() === 'accepted' && (
                    <button 
                      className="btn btn-success"
                      onClick={() => handleMarkSuccessful(swap.getId())}
                      disabled={loading}
                    >
                      Mark as Successful
                    </button>
                  )}
                  {swap.getStatus() === 'pending' && (
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleCancelSwap(swap.getId())}
                      disabled={loading}
                    >
                      Cancel Swap
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recent Successful Swaps Section */}
      <div className="swaps-section">
        <h2>Recent Successful Swaps</h2>
        {recentSuccessfulSwaps.length === 0 ? (
          <div className="empty-state">
            <p>No completed swaps yet.</p>
            <p>Complete your first swap to see it here!</p>
          </div>
        ) : (
          <div className="swaps-grid">
            {recentSuccessfulSwaps.map((swap, index) => (
              <div key={index} className="swap-card completed">
                <div className="swap-header">
                  <div className="swap-status">
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor('completed') }}
                    >
                      Completed
                    </span>
                  </div>
                  <div className="swap-date">
                    {formatDate(swap.completedAt)}
                  </div>
                </div>

                <div className="swap-content">
                  <div className="swap-direction">
                    <div className="swap-item">
                      <h4>You offered:</h4>
                      <div className="items-list">
                        {swap.offeredItems.map((item, itemIndex) => (
                          <div key={itemIndex} className="item-summary">
                            <span className="item-name">{item.title}</span>
                            <span className="item-category">{item.type}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="swap-arrow">⇄</div>

                    <div className="swap-item">
                      <h4>You received:</h4>
                      <div className="items-list">
                        <div className="item-summary">
                          <span className="item-name">{swap.requestedItem.title}</span>
                          <span className="item-category">{swap.requestedItem.type}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="swap-parties">
                    <div className="party-info">
                      <strong>With:</strong> {swap.recipient.username}
                    </div>
                    {swap.message && (
                      <div className="swap-message">
                        <strong>Message:</strong> {swap.message}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveSwapPage;
