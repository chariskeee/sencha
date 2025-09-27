import { useState, useEffect } from 'react';
import './HistoryPage.css';

const HistoryPage = ({ currentUser }) => {
  const [swapHistory, setSwapHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('all'); // 'all', 'received', 'given', 'services'
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date', 'item', 'partner'

  // Load user's swap history
  useEffect(() => {
    loadSwapHistory();
  }, [currentUser]);

  const loadSwapHistory = () => {
    setLoading(true);
    const history = currentUser.getSwapHistory();
    setSwapHistory(history);
    setLoading(false);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getFilteredAndSortedHistory = () => {
    let filtered = [...swapHistory];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(swap => 
        swap.requestedItem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        swap.offeredItems.some(item => item.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
        swap.requester.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        swap.recipient.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply type filter
    if (filter === 'received') {
      filtered = filtered.filter(swap => currentUser.id === swap.recipient.id);
    } else if (filter === 'given') {
      filtered = filtered.filter(swap => currentUser.id === swap.requester.id);
    } else if (filter === 'services') {
      filtered = filtered.filter(swap => 
        swap.requestedItem.type === 'Service' || 
        swap.offeredItems.some(item => item.type === 'Service')
      );
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.completedAt) - new Date(a.completedAt);
        case 'item':
          return a.requestedItem.title.localeCompare(b.requestedItem.title);
        case 'partner':
          const partnerA = currentUser.id === a.requester.id ? a.recipient.username : a.requester.username;
          const partnerB = currentUser.id === b.requester.id ? b.recipient.username : b.requester.username;
          return partnerA.localeCompare(partnerB);
        default:
          return 0;
      }
    });

    return filtered;
  };

  const getPartnerInfo = (swap) => {
    const isRequester = currentUser.id === swap.requester.id;
    return {
      username: isRequester ? swap.recipient.username : swap.requester.username,
      isRequester: isRequester
    };
  };

  const getTradeDirection = (swap) => {
    const isRequester = currentUser.id === swap.requester.id;
    return {
      received: isRequester ? swap.requestedItem : swap.offeredItems[0],
      given: isRequester ? swap.offeredItems[0] : swap.requestedItem
    };
  };

  const filteredHistory = getFilteredAndSortedHistory();

  if (loading) {
    return (
      <div className="history-page">
        <div className="loading">Loading swap history...</div>
      </div>
    );
  }

  return (
    <div className="history-page">
      <div className="page-header">
        <h1>Swap History</h1>
        <p>Your complete history of successful trades and exchanges</p>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search trades, items, or partners..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-controls">
          <div className="filter-group">
            <label>Filter by:</label>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Trades</option>
              <option value="received">Items Received</option>
              <option value="given">Items Given</option>
              <option value="services">Services</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Sort by:</label>
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="date">Date</option>
              <option value="item">Item Name</option>
              <option value="partner">Partner</option>
            </select>
          </div>
        </div>
      </div>

      {/* History Stats */}
      {swapHistory.length > 0 && (
        <div className="history-stats">
          <div className="stat-card">
            <span className="stat-number">{swapHistory.length}</span>
            <span className="stat-label">Total Trades</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {swapHistory.filter(swap => currentUser.id === swap.recipient.id).length}
            </span>
            <span className="stat-label">Items Received</span>
          </div>
          <div className="stat-card">
            <span className="stat-number">
              {swapHistory.filter(swap => currentUser.id === swap.requester.id).length}
            </span>
            <span className="stat-label">Items Given</span>
          </div>
        </div>
      )}

      {/* History List */}
      <div className="history-section">
        {filteredHistory.length === 0 ? (
          <div className="empty-state">
            {swapHistory.length === 0 ? (
              <>
                <div className="empty-icon">📚</div>
                <h3>No swap history yet</h3>
                <p>Complete your first swap to see it here!</p>
                <p>Start by browsing the marketplace or posting your own items.</p>
              </>
            ) : (
              <>
                <div className="empty-icon">🔍</div>
                <h3>No trades match your filters</h3>
                <p>Try adjusting your search terms or filters to see your trades.</p>
              </>
            )}
          </div>
        ) : (
          <div className="history-list">
            {filteredHistory.map((swap, index) => {
              const partner = getPartnerInfo(swap);
              const trade = getTradeDirection(swap);
              
              return (
                <div key={swap.id || index} className="history-item">
                  <div className="history-header">
                    <div className="trade-info">
                      <span className="trade-direction">
                        {partner.isRequester ? 'You received' : 'You gave'}
                      </span>
                      <span className="trade-item">{trade.received.title}</span>
                    </div>
                    <div className="trade-date">
                      {formatDate(swap.completedAt)}
                    </div>
                  </div>

                  <div className="history-content">
                    <div className="trade-details">
                      <div className="trade-direction-arrow">
                        <div className="trade-item-card received">
                          <div className="item-header">
                            <span className="item-type">{trade.received.type}</span>
                            <span className="trade-label">Received</span>
                          </div>
                          <div className="item-content">
                            <h4>{trade.received.title}</h4>
                            <p>{trade.received.description}</p>
                          </div>
                        </div>

                        <div className="trade-arrow">⇄</div>

                        <div className="trade-item-card given">
                          <div className="item-header">
                            <span className="item-type">{trade.given.type}</span>
                            <span className="trade-label">Given</span>
                          </div>
                          <div className="item-content">
                            <h4>{trade.given.title}</h4>
                            <p>{trade.given.description}</p>
                          </div>
                        </div>
                      </div>

                      <div className="trade-partner">
                        <div className="partner-info">
                          <strong>Trade Partner:</strong> {partner.username}
                        </div>
                        {swap.message && (
                          <div className="trade-message">
                            <strong>Message:</strong> {swap.message}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="history-footer">
                    <div className="trade-status">
                      <span className="status-badge completed">✓ Completed</span>
                    </div>
                    <div className="trade-id">
                      Trade #{swap.id}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
