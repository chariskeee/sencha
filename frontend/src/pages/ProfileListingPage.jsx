import { useState } from 'react';
import { Swap } from '../models';
import './ProfileListingPage.css';

const ProfileListingPage = ({ currentUser, onPageChange }) => {
  const [editingItem, setEditingItem] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [showArchived, setShowArchived] = useState(false);
  const [showSwapModal, setShowSwapModal] = useState(false);
  const [swapTargetItem, setSwapTargetItem] = useState(null);
  const [selectedOfferedItems, setSelectedOfferedItems] = useState([]);
  const [swapMessage, setSwapMessage] = useState('');

  // Get user's listings
  const activeListings = currentUser.getActiveListedItems();
  const soldListings = currentUser.getSoldListedItems();
  const archivedListings = currentUser.getArchivedItems();

  // Handle edit item
  const handleEditItem = (item) => {
    setEditingItem(item);
    setEditFormData({
      title: item.title,
      description: item.description,
      additionalInfo: { ...item.additionalInfo }
    });
  };

  // Handle save edit
  const handleSaveEdit = () => {
    if (editingItem) {
      editingItem.updateTitle(editFormData.title);
      editingItem.updateDescription(editFormData.description);
      editingItem.updateAdditionalInfo(editFormData.additionalInfo);
      setEditingItem(null);
      setEditFormData({});
    }
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditingItem(null);
    setEditFormData({});
  };

  // Handle mark as sold
  const handleMarkAsSold = (item) => {
    item.markAsSold();
    // Force re-render by updating state
    setEditingItem(null);
  };

  // Handle mark as available
  const handleMarkAsAvailable = (item) => {
    item.markAsAvailable();
    // Force re-render by updating state
    setEditingItem(null);
  };

  // Handle archive item
  const handleArchiveItem = (item) => {
    currentUser.archiveItem(item.id);
    // Force re-render by updating state
    setEditingItem(null);
  };

  // Handle unarchive item
  const handleUnarchiveItem = (item) => {
    currentUser.unarchiveItem(item.id);
    // Force re-render by updating state
    setEditingItem(null);
  };

  // Handle delete item
  const handleDeleteItem = (item) => {
    if (window.confirm('Are you sure you want to delete this listing? This action cannot be undone.')) {
      currentUser.removeListedItem(item.id);
      // Force re-render by updating state
      setEditingItem(null);
    }
  };

  // Handle profile click
  const handleProfileClick = (user) => {
    // For now, we'll just show an alert since we don't have a user profile page yet
    // In a real app, this would navigate to the user's profile page
    alert(`Navigate to ${user.username}'s profile page`);
    // Future implementation: onPageChange('user-profile', { userId: user.id });
  };

  // Handle swap request
  const handleSwapRequest = (item) => {
    setSwapTargetItem(item);
    setSelectedOfferedItems([]);
    setSwapMessage('');
    setShowSwapModal(true);
  };

  // Handle close swap modal
  const handleCloseSwapModal = () => {
    setShowSwapModal(false);
    setSwapTargetItem(null);
    setSelectedOfferedItems([]);
    setSwapMessage('');
  };

  // Handle select offered item
  const handleSelectOfferedItem = (item) => {
    setSelectedOfferedItems(prev => {
      if (prev.find(selected => selected.id === item.id)) {
        return prev.filter(selected => selected.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  // Handle submit swap request
  const handleSubmitSwapRequest = () => {
    if (selectedOfferedItems.length === 0) {
      alert('Please select at least one item to offer in exchange.');
      return;
    }

    if (!swapTargetItem) {
      alert('No target item selected.');
      return;
    }

    // Create swap request
    const swapRequest = new Swap(
      Date.now().toString(),
      currentUser,
      swapTargetItem.seller,
      swapTargetItem,
      selectedOfferedItems,
      swapMessage,
      'pending'
    );

    // Add to current user's sent requests
    currentUser.addSentSwapRequest(swapRequest);
    
    // Add to target user's received requests
    swapTargetItem.seller.addReceivedSwapRequest(swapRequest);

    alert(`Swap request sent to ${swapTargetItem.seller.username}!`);
    handleCloseSwapModal();
  };

  // Render listing card
  const renderListingCard = (item, isArchived = false) => {
    const isEditing = editingItem && editingItem.id === item.id;
    
    return (
      <div key={item.id} className={`listing-card ${isArchived ? 'archived' : ''} ${item.sold ? 'sold' : ''}`}>
        {/* Item Image */}
        <div className="listing-image">
          {item.getThumbnail() ? (
            <img src={item.getThumbnail()} alt={item.title} />
          ) : (
            <div className="no-image">No Image</div>
          )}
        </div>

        {/* Item Details */}
        <div className="listing-details">
          {isEditing ? (
            <div className="edit-form">
              <input
                type="text"
                value={editFormData.title}
                onChange={(e) => setEditFormData(prev => ({ ...prev, title: e.target.value }))}
                className="edit-input"
              />
              <textarea
                value={editFormData.description}
                onChange={(e) => setEditFormData(prev => ({ ...prev, description: e.target.value }))}
                className="edit-textarea"
                rows="3"
              />
              <div className="edit-actions">
                <button onClick={handleSaveEdit} className="btn btn-primary">Save</button>
                <button onClick={handleCancelEdit} className="btn btn-secondary">Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <h3 className="listing-title">{item.title}</h3>
              <p className="listing-description">{item.description}</p>
              <div className="listing-meta">
                <span className="listing-type">{item.type}</span>
                <span className="listing-date">{item.getTimeSincePosted()}</span>
                {item.sold && <span className="sold-badge">SOLD</span>}
                {isArchived && <span className="archived-badge">ARCHIVED</span>}
              </div>
              {item.additionalInfo.tags && item.additionalInfo.tags.length > 0 && (
                <div className="listing-tags">
                  {item.additionalInfo.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              )}
              
              {/* Owner Information */}
              <div className="listing-owner">
                <span className="offered-by">Offered by</span>
                <div 
                  className="owner-info"
                  onClick={() => item.seller && handleProfileClick(item.seller)}
                  title={`View ${item.seller ? item.seller.username : 'Unknown User'}'s profile`}
                >
                  <div className="owner-avatar">
                    {item.seller && item.seller.profileInfo && item.seller.profileInfo.avatar ? (
                      <img src={item.seller.profileInfo.avatar} alt={item.seller.username} />
                    ) : (
                      <div className="default-avatar">
                        {item.seller ? item.seller.username.charAt(0).toUpperCase() : 'U'}
                      </div>
                    )}
                  </div>
                  <span className="owner-name">{item.seller ? item.seller.username : 'Unknown User'}</span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Action Buttons */}
        {!isEditing && (
          <div className="listing-actions">
            <button onClick={() => handleEditItem(item)} className="btn btn-outline">
              Edit
            </button>
            {!item.sold && (
              <button onClick={() => handleMarkAsSold(item)} className="btn btn-warning">
                Mark as Sold
              </button>
            )}
            {item.sold && (
              <button onClick={() => handleMarkAsAvailable(item)} className="btn btn-success">
                Mark as Available
              </button>
            )}
            {!isArchived ? (
              <button onClick={() => handleArchiveItem(item)} className="btn btn-outline">
                Archive
              </button>
            ) : (
              <button onClick={() => handleUnarchiveItem(item)} className="btn btn-outline">
                Unarchive
              </button>
            )}
            <button onClick={() => handleDeleteItem(item)} className="btn btn-danger">
              Delete
            </button>
            {!item.sold && item.seller && item.seller.id !== currentUser.id && (
              <button onClick={() => handleSwapRequest(item)} className="btn btn-swap">
                Request a Swap
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="profile-listing-page">
      <div className="profile-listing-container">
        {/* Welcome Message */}
        <div className="welcome-section">
          <h1 className="welcome-title">Welcome to your listings</h1>
          <p className="welcome-subtitle">
            Manage your active listings, view sold items, and organize your archived listings.
          </p>
        </div>

        {/* Statistics */}
        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">{activeListings.length}</div>
              <div className="stat-label">Active Listings</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{soldListings.length}</div>
              <div className="stat-label">Sold Items</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{archivedListings.length}</div>
              <div className="stat-label">Archived Items</div>
            </div>
          </div>
        </div>

        {/* Toggle Archived View */}
        <div className="toggle-section">
          <button
            onClick={() => setShowArchived(!showArchived)}
            className={`toggle-btn ${showArchived ? 'active' : ''}`}
          >
            {showArchived ? 'Show Active Listings' : 'Show Archived Listings'}
          </button>
        </div>

        {/* Current Listings */}
        {!showArchived && (
          <div className="listings-section">
            <h2 className="section-title">Current Listings</h2>
            {activeListings.length > 0 ? (
              <div className="listings-grid">
                {activeListings.map(item => renderListingCard(item))}
              </div>
            ) : (
              <div className="empty-state">
                <p>You don't have any active listings yet.</p>
                <button onClick={() => onPageChange('post')} className="btn btn-primary">
                  Create Your First Listing
                </button>
              </div>
            )}
          </div>
        )}

        {/* Archived Listings */}
        {showArchived && (
          <div className="listings-section">
            <h2 className="section-title">Archived Listings</h2>
            {archivedListings.length > 0 ? (
              <div className="listings-grid">
                {archivedListings.map(item => renderListingCard(item, true))}
              </div>
            ) : (
              <div className="empty-state">
                <p>You don't have any archived listings.</p>
              </div>
            )}
          </div>
        )}

        {/* Sold Section */}
        {soldListings.length > 0 && (
          <div className="listings-section sold-section">
            <h2 className="section-title">Sold Items</h2>
            <div className="listings-grid">
              {soldListings.map(item => renderListingCard(item))}
            </div>
          </div>
        )}
      </div>

      {/* Swap Request Modal */}
      {showSwapModal && swapTargetItem && (
        <div className="modal-overlay">
          <div className="modal-content swap-modal">
            <div className="modal-header">
              <h2>Request a Swap</h2>
              <button onClick={handleCloseSwapModal} className="modal-close">×</button>
            </div>
            
            <div className="modal-body">
              {/* Target Item */}
              <div className="swap-target-section">
                <h3>Item you want:</h3>
                <div className="swap-target-item">
                  <div className="target-item-image">
                    {swapTargetItem.getThumbnail() ? (
                      <img src={swapTargetItem.getThumbnail()} alt={swapTargetItem.title} />
                    ) : (
                      <div className="no-image">No Image</div>
                    )}
                  </div>
                  <div className="target-item-details">
                    <h4>{swapTargetItem.title}</h4>
                    <p>{swapTargetItem.description}</p>
                    <span className="target-item-owner">by {swapTargetItem.seller.username}</span>
                  </div>
                </div>
              </div>

              {/* Your Items to Offer */}
              <div className="swap-offer-section">
                <h3>Select items to offer:</h3>
                <div className="offered-items-grid">
                  {activeListings.map(item => (
                    <div 
                      key={item.id} 
                      className={`offered-item-card ${selectedOfferedItems.find(selected => selected.id === item.id) ? 'selected' : ''}`}
                      onClick={() => handleSelectOfferedItem(item)}
                    >
                      <div className="offered-item-image">
                        {item.getThumbnail() ? (
                          <img src={item.getThumbnail()} alt={item.title} />
                        ) : (
                          <div className="no-image">No Image</div>
                        )}
                      </div>
                      <div className="offered-item-details">
                        <h5>{item.title}</h5>
                        <p>{item.type}</p>
                      </div>
                      {selectedOfferedItems.find(selected => selected.id === item.id) && (
                        <div className="selected-indicator">✓</div>
                      )}
                    </div>
                  ))}
                </div>
                {activeListings.length === 0 && (
                  <p className="no-items-message">You don't have any active listings to offer.</p>
                )}
              </div>

              {/* Message */}
              <div className="swap-message-section">
                <h3>Message (optional):</h3>
                <textarea
                  value={swapMessage}
                  onChange={(e) => setSwapMessage(e.target.value)}
                  placeholder="Add a message to explain your swap request..."
                  className="swap-message-input"
                  rows="3"
                />
              </div>
            </div>

            <div className="modal-footer">
              <button onClick={handleCloseSwapModal} className="btn btn-secondary">
                Cancel
              </button>
              <button 
                onClick={handleSubmitSwapRequest} 
                className="btn btn-primary"
                disabled={selectedOfferedItems.length === 0}
              >
                Send Swap Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileListingPage;
