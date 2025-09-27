import { useState, useEffect } from 'react';
import './MarketplacePage.css';

const MarketplacePage = ({ currentUser, searchQuery = '', onClearSearch, onSearchChange }) => {
  const [marketplaceItems, setMarketplaceItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'item', 'service'
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [savedItems, setSavedItems] = useState(new Set());

  // Load marketplace items (in a real app, this would come from an API)
  useEffect(() => {
    loadMarketplaceItems();
  }, []);

  // Update local search query when prop changes
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const loadMarketplaceItems = () => {
    setLoading(true);
    
    // Create sample marketplace items (excluding user's own items)
    const sampleItems = [
      {
        id: 'market1',
        type: 'Item',
        title: 'The Beatles Vinyl Records',
        description: 'Collection of The Beatles classic rock vinyl records from the 70s and 80s',
        seller: { id: 'seller1', username: 'Miranda Koffman' },
        additionalInfo: { condition: 'Good', genre: 'Rock' },
        datePosted: new Date('2024-01-15'),
        image: '/src/assets/item-images/One.jpg',
        imageAlt: 'Vintage vinyl records'
      },
      {
        id: 'market2',
        type: 'Service',
        title: 'Photography Session',
        description: 'Professional portrait photography session for special occasions',
        seller: { id: 'seller2', username: 'Alex Chen' },
        additionalInfo: { duration: '2 hours', location: 'Studio' },
        datePosted: new Date('2024-01-14'),
        image: '/src/assets/item-images/Two.jpg',
        imageAlt: 'Professional photography session'
      },
      {
        id: 'market3',
        type: 'Item',
        title: 'Gaming Console',
        description: 'PlayStation 5 with 3 games included',
        seller: { id: 'seller3', username: 'Jordan Martinez' },
        additionalInfo: { condition: 'Like New', games: 'Spider-Man, Horizon, Ratchet & Clank' },
        datePosted: new Date('2024-01-13'),
        image: '/src/assets/item-images/Three.jpg',
        imageAlt: 'Gaming console with controller'
      },
      {
        id: 'market4',
        type: 'Service',
        title: 'Language Tutoring',
        description: 'Spanish language tutoring for beginners',
        seller: { id: 'seller4', username: 'Sofia Rodriguez' },
        additionalInfo: { level: 'Beginner', duration: '1 hour sessions' },
        datePosted: new Date('2024-01-12'),
        image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=200&fit=crop',
        imageAlt: 'Language learning materials'
      },
      {
        id: 'market5',
        type: 'Item',
        title: 'Art Supplies',
        description: 'Complete set of professional art supplies including paints, brushes, and canvas',
        seller: { id: 'seller5', username: 'Emma Thompson' },
        additionalInfo: { condition: 'New', brand: 'Professional Grade' },
        datePosted: new Date('2024-01-11'),
        image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=200&fit=crop',
        imageAlt: 'Professional art supplies'
      },
      {
        id: 'market7',
        type: 'Item',
        title: 'Vintage Camera',
        description: 'Beautiful vintage film camera in excellent condition',
        seller: { id: 'seller7', username: 'David Kim' },
        additionalInfo: { condition: 'Excellent', brand: 'Vintage' },
        datePosted: new Date('2024-01-09'),
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=200&fit=crop',
        imageAlt: 'Vintage film camera'
      },
      {
        id: 'market8',
        type: 'Service',
        title: 'Guitar Lessons',
        description: 'Professional guitar lessons for all skill levels',
        seller: { id: 'seller8', username: 'Marcus Johnson' },
        additionalInfo: { level: 'All Levels', duration: '1 hour sessions' },
        datePosted: new Date('2024-01-08'),
        image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=400&h=200&fit=crop',
        imageAlt: 'Guitar lessons'
      },
      {
        id: 'market9',
        type: 'Item',
        title: 'Designer Watch',
        description: 'Luxury Swiss watch, barely worn',
        seller: { id: 'seller9', username: 'Isabella Williams' },
        additionalInfo: { condition: 'Like New', brand: 'Swiss' },
        datePosted: new Date('2024-01-07'),
        image: 'https://images.unsplash.com/photo-1523170335258-f5c4b5b5b5b5?w=400&h=200&fit=crop',
        imageAlt: 'Luxury designer watch'
      }
    ];
    
    setMarketplaceItems(sampleItems);
    setLoading(false);
  };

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

  const handleSearch = () => {
    if (onSearchChange) {
      onSearchChange(localSearchQuery);
    }
  };

  const handleClearSearch = () => {
    setLocalSearchQuery('');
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
    let filteredItems = marketplaceItems;
    
    // Apply type filter
    if (filter !== 'all') {
      filteredItems = filteredItems.filter(item => item.type.toLowerCase() === filter);
    }
    
    // Apply search filter
    if (localSearchQuery.trim()) {
      const searchTerm = localSearchQuery.toLowerCase();
      filteredItems = filteredItems.filter(item => {
        return item.title.toLowerCase().includes(searchTerm) ||
               item.description.toLowerCase().includes(searchTerm) ||
               item.type.toLowerCase().includes(searchTerm) ||
               item.seller.username.toLowerCase().includes(searchTerm) ||
               (item.additionalInfo && Object.values(item.additionalInfo).some(value => 
                 value.toString().toLowerCase().includes(searchTerm)
               ));
      });
    }
    
    return filteredItems;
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
            All ({marketplaceItems.length})
          </button>
          <button 
            className={`filter-tab ${filter === 'item' ? 'active' : ''}`}
            onClick={() => setFilter('item')}
          >
            Items ({marketplaceItems.filter(item => item.type === 'Item').length})
          </button>
          <button 
            className={`filter-tab ${filter === 'service' ? 'active' : ''}`}
            onClick={() => setFilter('service')}
          >
            Services ({marketplaceItems.filter(item => item.type === 'Service').length})
          </button>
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
              <div key={item.id} className="marketplace-item-card">
                <div className="item-header">
                  <div className="item-type-badge">
                    {item.type}
                  </div>
                  <button 
                    className={`save-btn ${savedItems.has(item.id) ? 'saved' : ''}`}
                    onClick={() => handleSaveItem(item)}
                    title={savedItems.has(item.id) ? "Remove from saved" : "Save item"}
                  >
                    {savedItems.has(item.id) ? 'Saved' : 'Save'}
                  </button>
                </div>

                <div className="item-image">
                  <img 
                    src={item.image} 
                    alt={item.imageAlt}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div style={{ display: 'none' }}>
                    {item.type === 'Item' ? '📦' : '🔧'}
                  </div>
                </div>

                <div className="item-content">
                  <h3 className="item-title">{item.title}</h3>
                  <p className="item-description">{item.description}</p>
                  
                  <div className="item-meta">
                    <div className="seller-info">
                      <span className="seller-label">Posted by:</span>
                      <span className="seller-name">{item.seller.username}</span>
                    </div>
                    <div className="date-posted">
                      {formatDate(item.datePosted)}
                    </div>
                  </div>

                  {item.additionalInfo && Object.keys(item.additionalInfo).length > 0 && (
                    <div className="additional-info">
                      {Object.entries(item.additionalInfo).map(([key, value]) => (
                        <div key={key} className="info-item">
                          <span className="info-label">{key}:</span>
                          <span className="info-value">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}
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
