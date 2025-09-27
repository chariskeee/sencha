import { useState } from 'react';
import './Navigation.css';

const Navigation = ({ currentPage, onPageChange }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const handlePageClick = (page) => {
    if (onPageChange) {
      onPageChange(page);
    }
    setIsProfileOpen(false);
  };

  const profileSubTabs = [
    { name: 'MY PROFILE', page: 'my-profile' },
    { name: 'POST', page: 'post' },
    { name: 'YOUR LISTING', page: 'your-listing' },
    { name: 'ACTIVE SWAPS', page: 'active-swaps' },
    { name: 'SWAP REQUESTS', page: 'swap-requests' },
    { name: 'SAVED', page: 'saved' },
    { name: 'HISTORY', page: 'history' }
  ];

  return (
    <nav className="navigation">
      <div className="nav-container">
        {/* Logo placeholder - aligned to furthest left */}
        <div className="nav-logo">
          <button 
            className="logo-placeholder logo-btn" 
            onClick={() => handlePageClick('home')}
          >
            USydSwap
          </button>
        </div>

        {/* Main pages - aligned to the right */}
        <div className="nav-pages">
          <button 
            className="nav-link nav-btn" 
            onClick={() => handlePageClick('marketplace')}
          >
            MARKETPLACE
          </button>
          <button 
            className="nav-link nav-btn" 
            onClick={() => handlePageClick('inbox')}
          >
            INBOX
          </button>
          
          {/* Profile dropdown */}
          <div className="nav-dropdown">
            <button 
              className="nav-link nav-profile-btn" 
              onClick={toggleProfile}
              onMouseEnter={() => setIsProfileOpen(true)}
            >
              PROFILE
            </button>
            
            {isProfileOpen && (
              <div 
                className="dropdown-menu"
                onMouseLeave={() => setIsProfileOpen(false)}
              >
                {profileSubTabs.map((tab, index) => (
                  <button 
                    key={index} 
                    className="dropdown-item"
                    onClick={() => handlePageClick(tab.page)}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
