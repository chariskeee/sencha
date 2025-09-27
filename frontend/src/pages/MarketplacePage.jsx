import { useState, useEffect } from 'react';
import './MarketplacePage.css';
import { useListings } from '../hooks/useListings';
import { useCategories } from '../hooks/useCategories';

const MarketplacePage = ({ currentUser, searchQuery = '', onClearSearch, onSearchChange }) => {
  const { listings, loading, error, searchListings } = useListings();
  const { categories } = useCategories();
  const [filter, setFilter] = useState('all'); // 'all', 'item', 'service', 'hobby', 'tutoring', 'time'
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [savedItems, setSavedItems] = useState(new Set());
  const [searchResults, setSearchResults] = useState(null);

  // Update local search query when prop changes
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const handleSaveItem = (item) => {
    if (savedItems.has(item.id)) {
      // Remove from saved items
      setSavedItems(prev => {
        const newSet = new Set(prev);
        newSet.delete(item.id);
        return newSet;
      });
    } else {
      // Add to saved items
      setSavedItems(prev => new Set([...prev, item.id]));
    }
  };

  const handleContactSeller = (item) => {
    alert(`Contacting ${item.seller.username} about "${item.title}"`);
  };

  const handleMakeOffer = (item) => {
    alert(`Making an offer for "${item.title}"`);
  };

  const handleSearchInputChange = (e) => {
    setLocalSearchQuery(e.target.value);
  };

  const handleSearch = async () => {
    if (localSearchQuery.trim()) {
      try {
        const results = await searchListings(localSearchQuery);
        setSearchResults(results);
      } catch (err) {
        console.error('Search failed:', err);
      }
    } else {
      setSearchResults(null);
    }

    if (onSearchChange) {
      onSearchChange(localSearchQuery);
    }
  };

  const handleClearSearch = () => {
    setLocalSearchQuery('');
    setSearchResults(null);
    if (onClearSearch) {
      onClearSearch();
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getFilteredItems = () => {
    let itemsToFilter = searchResults ? searchResults.results : listings;

    // Apply category filter
    if (filter !== 'all') {
      itemsToFilter = itemsToFilter.filter(item => {
        const categoryName = item.category?.name?.toLowerCase();
        return categoryName === filter.toLowerCase();
      });
    }

    return itemsToFilter;
  };

  const filteredItems = getFilteredItems();

  if (loading) {
    return (
      <div className="marketplace-page">
        <div className="loading">Loading marketplace...</div>
      </div>
    );
  }

  return (
    <div className="marketplace-page">
      <div className="page-header">
        <h1>Marketplace</h1>
        {localSearchQuery.trim() ? (
          <p>Search results for "{localSearchQuery}" ({filteredItems.length} items found)</p>
        ) : (
          <p>Discover items and services available for swap</p>
        )}
      </div>

      {/* Search Bar */}
      <div className="marketplace-search-section">
        <div className="search-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for items or services..."
              className="search-input"
              value={localSearchQuery}
              onChange={handleSearchInputChange}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <button className="search-button" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Filter Section */}
      <div className="filter-section">
        {localSearchQuery.trim() && (
          <div className="search-indicator">
            <span>Searching for: "{localSearchQuery}"</span>
            <button
              className="clear-search-btn"
              onClick={handleClearSearch}
            >
              Clear Search
            </button>
          </div>
        )}
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All ({listings.length})
          </button>
          {categories.map(category => (
            <button
              key={category._id}
              className={`filter-tab ${filter === category.name.toLowerCase() ? 'active' : ''}`}
              onClick={() => setFilter(category.name.toLowerCase())}
            >
              {category.name} ({listings.filter(item => item.category?.name === category.name).length})
            </button>
          ))}
        </div>
      </div>

      {/* Marketplace Items Grid */}
      <div className="marketplace-section">
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No items match your filter</h3>
            <p>Try selecting a different category to see available items.</p>
          </div>
        ) : (
          <div className="items-grid">
            {filteredItems.map((item) => (
              <div key={item._id} className="marketplace-item-card">
                <div className="item-header">
                  <div className="item-type-badge">
                    {item.category?.name || 'Unknown'}
                  </div>
                  <button
                    className={`save-btn ${savedItems.has(item._id) ? 'saved' : ''}`}
                    onClick={() => handleSaveItem(item)}
                    title={savedItems.has(item._id) ? "Remove from saved" : "Save item"}
                  >
                    {savedItems.has(item._id) ? 'Saved' : 'Save'}
                  </button>
                </div>

                <div className="item-image">
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '200px',
                    backgroundColor: '#f5f5f5',
                    fontSize: '48px'
                  }}>
                    {item.category?.name === 'Item' ? '📦' :
                      item.category?.name === 'Service' ? '🔧' :
                        item.category?.name === 'Hobby' ? '🎨' :
                          item.category?.name === 'Tutoring' ? '📚' :
                            item.category?.name === 'Time' ? '⏰' : '📋'}
                  </div>
                </div>

                <div className="item-content">
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-description">{item.description}</p>

                  <div className="item-meta">
                    <div className="seller-info">
                      <span className="seller-label">Posted by:</span>
                      <span className="seller-name">{item.user?.firstname} {item.user?.lastname}</span>
                    </div>
                    <div className="date-posted">
                      {formatDate(item.createdAt)}
                    </div>
                  </div>
                </div>

                <div className="item-actions">
                  <button
                    className="btn btn-secondary"
                    onClick={() => handleContactSeller(item)}
                  >
                    Message
                  </button>
                  <button
                    className="btn btn-primary"
                    onClick={() => handleMakeOffer(item)}
                  >
                    Request Swap
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MarketplacePage;

