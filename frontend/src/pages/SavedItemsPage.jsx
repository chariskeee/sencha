import { useState, useEffect } from 'react';
import './SavedItemsPage.css';

const SavedItemsPage = ({ currentUser }) => {
  const [savedItems, setSavedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'item', 'service'

  // Load user's saved items
  useEffect(() => {
    loadSavedItems();
  }, [currentUser]);

  const loadSavedItems = () => {
    setLoading(true);
    const items = currentUser.getSavedItems();
    setSavedItems(items);
    setLoading(false);
  };

  const handleUnsaveItem = async (itemId) => {
    if (!confirm('Are you sure you want to remove this item from your saved list?')) {
      return;
    }

    try {
      setLoading(true);
      
      const success = currentUser.removeSavedItem(itemId);
      if (success) {
        // Reload saved items to reflect changes
        loadSavedItems();
        alert('Item removed from saved list');
      } else {
        alert('Failed to remove item from saved list');
      }
    } catch (error) {
      console.error('Error removing saved item:', error);
      alert('Failed to remove item from saved list');
    } finally {
      setLoading(false);
    }
  };

  const handleContactSeller = (item) => {
    // In a real app, this would open a chat or contact form
    alert(`Contacting ${item.getSeller().username} about "${item.getTitle()}"`);
  };

  const handleMakeOffer = (item) => {
    // In a real app, this would open a swap request form
    alert(`Making an offer for "${item.getTitle()}"`);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getFilteredItems = () => {
    if (filter === 'all') {
      return savedItems;
    }
    return savedItems.filter(item => item.getType().toLowerCase() === filter);
  };

  const filteredItems = getFilteredItems();

  if (loading) {
    return (
      <div className="saved-items-page">
        <div className="loading">Loading saved items...</div>
      </div>
    );
  }

  return (
    <div className="saved-items-page">
      <div className="page-header">
        <h1>Saved Items</h1>
        <p>Your collection of saved listings from the marketplace</p>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        <div className="filter-tabs">
          <button 
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({savedItems.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'item' ? 'active' : ''}`}
            onClick={() => setFilter('item')}
          >
            Items ({savedItems.filter(item => item.getType() === 'Item').length})
          </button>
          <button 
            className={`filter-tab ${filter === 'service' ? 'active' : ''}`}
            onClick={() => setFilter('service')}
          >
            Services ({savedItems.filter(item => item.getType() === 'Service').length})
          </button>
        </div>
      </div>

      {/* Saved Items Grid */}
      <div className="saved-items-section">
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            {savedItems.length === 0 ? (
              <>
                <div className="empty-icon">💾</div>
                <h3>No saved items yet</h3>
                <p>Start browsing the marketplace and save items you're interested in!</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    // In a real app, this would navigate to marketplace
                    alert('Navigate to Marketplace to browse more items!');
                  }}
                >
                  Browse Marketplace
                </button>
              </>
            ) : (
              <>
                <div className="empty-icon">🔍</div>
                <h3>No items match your filter</h3>
                <p>Try selecting a different category to see your saved items.</p>
              </>
            )}
          </div>
        ) : (
          <div className="items-grid">
            {filteredItems.map((item) => (
              <div key={item.id} className="saved-item-card">
                <div className="item-header">
                  <div className="item-type-badge">
                    {item.getType()}
                  </div>
                  <button 
                    className="unsave-btn"
                    onClick={() => handleUnsaveItem(item.id)}
                    title="Remove from saved"
                  >
                    ❌
                  </button>
                </div>

                <div className="item-content">
                  <h3 className="item-title">{item.getTitle()}</h3>
                  <p className="item-description">{item.getDescription()}</p>
                  
                  <div className="item-meta">
                    <div className="seller-info">
                      <span className="seller-label">Seller:</span>
                      <span className="seller-name">{item.getSeller().username}</span>
                    </div>
                    <div className="date-posted">
                      {formatDate(item.getDatePosted())}
                    </div>
                  </div>

                  {item.getAdditionalInfo() && Object.keys(item.getAdditionalInfo()).length > 0 && (
                    <div className="additional-info">
                      {Object.entries(item.getAdditionalInfo()).map(([key, value]) => (
                        <div key={key} className="info-item">
                          <span className="info-label">{key}:</span>
                          <span className="info-value">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {item.getImages().length > 0 && (
                    <div className="item-images">
                      <div className="image-count">
                        📷 {item.getImages().length} image{item.getImages().length > 1 ? 's' : ''}
                      </div>
                    </div>
                  )}
                </div>

                <div className="item-actions">
                  <button 
                    className="btn btn-secondary"
                    onClick={() => handleContactSeller(item)}
                  >
                    Contact Seller
                  </button>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleMakeOffer(item)}
                  >
                    Make Offer
                  </button>
                </div>

                {item.isSold() && (
                  <div className="sold-overlay">
                    <span className="sold-badge">SOLD</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Summary Stats */}
      {savedItems.length > 0 && (
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-number">{savedItems.length}</span>
            <span className="stat-label">Total Saved</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{savedItems.filter(item => item.getType() === 'Item').length}</span>
            <span className="stat-label">Items</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{savedItems.filter(item => item.getType() === 'Service').length}</span>
            <span className="stat-label">Services</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{savedItems.filter(item => item.isSold()).length}</span>
            <span className="stat-label">Sold</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default SavedItemsPage;
