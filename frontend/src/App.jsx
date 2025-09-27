import { useEffect, useState } from 'react'
import './App.css'
import Navigation from './components/Navigation'
import PostPage from './pages/PostPage'
import ProfileListingPage from './pages/ProfileListingPage'
import MyProfilePage from './pages/MyProfilePage'
import ActiveSwapPage from './pages/ActiveSwapPage'
import SavedItemsPage from './pages/SavedItemsPage'
import MarketplacePage from './pages/MarketplacePage'
import SwapRequestsPage from './pages/SwapRequestsPage'
import HistoryPage from './pages/HistoryPage'
import InboxPage from './pages/InboxPage'
import { User, Item, Swap, Message } from './models'

function App() {
  const options = [
    'Tutoring',
    'Groceries',
    'Hobbies',
    'Furniture',
    'Clothes',
  ]

  const [index, setIndex] = useState(0)
  const [currentPage, setCurrentPage] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Create a sample user for demonstration
  const [currentUser] = useState(() => {
    const user = new User('1', 'demo_user', 'demo@example.com');
    
    // Create sample users for swaps
    const otherUser1 = new User('2', 'alice_swapper', 'alice@example.com');
    const otherUser2 = new User('3', 'bob_trader', 'bob@example.com');
    
    // Create sample items
    const userItem1 = new Item('item1', 'Item', 'Vintage Camera', 'A beautiful vintage film camera in excellent condition', user);
    const userItem2 = new Item('item2', 'Service', 'Guitar Lessons', 'Professional guitar lessons for beginners', user);
    const otherItem1 = new Item('item3', 'Item', 'MacBook Pro', '2019 MacBook Pro, 16GB RAM, 512GB SSD', otherUser1);
    const otherItem2 = new Item('item4', 'Item', 'Designer Watch', 'Luxury Swiss watch, barely worn', otherUser2);
    
    // Add items to user's listings
    user.addListedItem(userItem1);
    user.addListedItem(userItem2);
    otherUser1.addListedItem(otherItem1);
    otherUser2.addListedItem(otherItem2);
    
    // Create sample active swaps
    const activeSwap1 = new Swap(
      'swap1',
      user,
      otherUser1,
      otherItem1,
      [userItem1],
      'I really need a laptop for my studies. This camera is in perfect condition!',
      'accepted'
    );
    
    const activeSwap2 = new Swap(
      'swap2',
      otherUser2,
      user,
      userItem2,
      [otherItem2],
      'I\'d love to learn guitar! This watch is authentic and in great condition.',
      'pending'
    );
    
    // Add active swaps
    user.addActiveSwap(activeSwap1);
    user.addActiveSwap(activeSwap2);
    otherUser1.addActiveSwap(activeSwap1);
    otherUser2.addActiveSwap(activeSwap2);
    
    // Create sample completed swaps for history
    const completedItem1 = new Item('item5', 'Item', 'Coffee Maker', 'High-quality espresso machine', user);
    const completedItem2 = new Item('item6', 'Item', 'Books Collection', 'Set of classic literature books', otherUser1);
    
    const completedSwap = new Swap(
      'swap3',
      user,
      otherUser1,
      completedItem2,
      [completedItem1],
      'Great trade! Thanks for the books.',
      'completed'
    );
    
    // Add to swap history
    user.addSwapToHistory(completedSwap);
    otherUser1.addSwapToHistory(completedSwap);
    
    // Create additional sample history items
    const historyItem1 = new Item('hist1', 'Item', 'Vintage Books', 'Collection of classic literature books', otherUser1, { condition: 'Good', genre: 'Classic Literature' });
    const historyItem2 = new Item('hist2', 'Service', 'Photography Session', 'Professional portrait photography', user, { duration: '2 hours', location: 'Studio' });
    
    const historySwap1 = new Swap(
      'hist1',
      user,
      otherUser1,
      historyItem1,
      [historyItem2],
      'Great trade! The books are in excellent condition.',
      'completed'
    );
    historySwap1.completedAt = new Date('2024-01-05');
    
    const historyItem3 = new Item('hist3', 'Item', 'Art Supplies', 'Complete set of professional art supplies', user, { condition: 'New', brand: 'Professional Grade' });
    const historyItem4 = new Item('hist4', 'Service', 'Language Tutoring', 'Spanish language tutoring sessions', otherUser2, { level: 'Intermediate', duration: '1 hour' });
    
    const historySwap2 = new Swap(
      'hist2',
      otherUser2,
      user,
      historyItem3,
      [historyItem4],
      'Perfect exchange! The art supplies are exactly what I needed.',
      'completed'
    );
    historySwap2.completedAt = new Date('2024-01-08');
    
    // Add to history
    user.addSwapToHistory(historySwap1);
    user.addSwapToHistory(historySwap2);
    otherUser1.addSwapToHistory(historySwap1);
    otherUser2.addSwapToHistory(historySwap2);
    
    // Create sample items for saved items demonstration
    const savedItem1 = new Item('saved1', 'Item', 'Vintage Vinyl Records', 'Collection of classic rock vinyl records from the 70s and 80s', otherUser1, { condition: 'Good', genre: 'Rock' });
    const savedItem2 = new Item('saved2', 'Service', 'Photography Session', 'Professional portrait photography session for special occasions', otherUser2, { duration: '2 hours', location: 'Studio' });
    const savedItem3 = new Item('saved3', 'Item', 'Gaming Console', 'PlayStation 5 with 3 games included', otherUser1, { condition: 'Like New', games: 'Spider-Man, Horizon, Ratchet & Clank' });
    const savedItem4 = new Item('saved4', 'Service', 'Language Tutoring', 'Spanish language tutoring for beginners', otherUser2, { level: 'Beginner', duration: '1 hour sessions' });
    
    // Add items to saved list
    user.saveItem(savedItem1);
    user.saveItem(savedItem2);
    user.saveItem(savedItem3);
    user.saveItem(savedItem4);
    
    // Create sample swap requests for demonstration
    const requestItem1 = new Item('req1', 'Item', 'Vintage Guitar', 'Beautiful vintage acoustic guitar from the 60s', otherUser1, { condition: 'Excellent', brand: 'Fender' });
    const requestItem2 = new Item('req2', 'Service', 'Web Development', 'Full-stack web development services', otherUser2, { duration: '2 weeks', tech: 'React, Node.js' });
    
    // Create swap requests received by the user
    const receivedRequest1 = new Swap(
      'req1',
      otherUser1,
      user,
      userItem1, // User's vintage camera
      [requestItem1],
      'I\'d love to trade my vintage guitar for your camera. It\'s in excellent condition!',
      'pending'
    );
    
    const receivedRequest2 = new Swap(
      'req2',
      otherUser2,
      user,
      userItem2, // User's guitar lessons
      [requestItem2],
      'I can offer web development services in exchange for guitar lessons. Perfect for learning!',
      'pending'
    );
    
    // Create swap requests sent by the user
    const sentRequest1 = new Swap(
      'req3',
      user,
      otherUser1,
      otherItem1, // Other user's MacBook
      [userItem1], // User's vintage camera
      'I\'d love to trade my vintage camera for your MacBook. Perfect for my studies!',
      'pending'
    );
    
    const sentRequest2 = new Swap(
      'req4',
      user,
      otherUser2,
      otherItem2, // Other user's designer watch
      [userItem2], // User's guitar lessons
      'I can offer guitar lessons in exchange for your watch. Great for learning music!',
      'accepted'
    );
    
    // Add received requests
    user.addReceivedSwapRequest(receivedRequest1);
    user.addReceivedSwapRequest(receivedRequest2);
    otherUser1.addSentSwapRequest(receivedRequest1);
    otherUser2.addSentSwapRequest(receivedRequest2);
    
    // Add sent requests
    user.addSentSwapRequest(sentRequest1);
    user.addSentSwapRequest(sentRequest2);
    otherUser1.addReceivedSwapRequest(sentRequest1);
    otherUser2.addReceivedSwapRequest(sentRequest2);
    
    // Create sample messages for demonstration
    const message1 = new Message(
      'msg1',
      otherUser1,
      user,
      'Hi! I\'m interested in your vintage camera. Is it still available?',
      userItem1, // Item context
      'inquiry'
    );
    
    const message2 = new Message(
      'msg2',
      user,
      otherUser1,
      'Yes, it\'s still available! It\'s in excellent condition. Are you interested in trading?',
      userItem1,
      'response'
    );
    
    const message3 = new Message(
      'msg3',
      otherUser1,
      user,
      'I have a vintage guitar that might interest you. Would you like to see it?',
      userItem1,
      'offer'
    );
    
    const message4 = new Message(
      'msg4',
      otherUser2,
      user,
      'Hello! I saw your guitar lessons listing. Do you teach beginners?',
      userItem2,
      'inquiry'
    );
    
    const message5 = new Message(
      'msg5',
      user,
      otherUser2,
      'Yes, I do teach beginners! I have experience with all skill levels.',
      userItem2,
      'response'
    );
    
    // Add messages to users
    user.addReceivedMessage(message1);
    user.addSentMessage(message2);
    user.addReceivedMessage(message3);
    user.addReceivedMessage(message4);
    user.addSentMessage(message5);
    
    otherUser1.addSentMessage(message1);
    otherUser1.addReceivedMessage(message2);
    otherUser1.addSentMessage(message3);
    
    otherUser2.addSentMessage(message4);
    otherUser2.addReceivedMessage(message5);
    
    return user;
  })

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prev) => (prev + 1) % options.length)
    }, 1200)

    return () => clearInterval(intervalId)
  }, [])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleItemPosted = (newItem) => {
    console.log('New item posted:', newItem.getSummary())
    // You can add additional logic here, like showing a notification
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setCurrentPage('marketplace')
    }
  }

  const handleSearchInputChange = (e) => {
    setSearchQuery(e.target.value)
  }

  const handleClearSearch = () => {
    setSearchQuery('')
  }

  const handleSearchChange = (newQuery) => {
    setSearchQuery(newQuery)
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'post':
        return <PostPage currentUser={currentUser} onItemPosted={handleItemPosted} />
      case 'marketplace':
        return <MarketplacePage currentUser={currentUser} searchQuery={searchQuery} onClearSearch={handleClearSearch} onSearchChange={handleSearchChange} />
      case 'inbox':
        return <InboxPage currentUser={currentUser} />
      case 'my-profile':
        return <MyProfilePage currentUser={currentUser} />
      case 'your-listing':
        return <ProfileListingPage currentUser={currentUser} onPageChange={handlePageChange} />
      case 'active-swaps':
        return <ActiveSwapPage currentUser={currentUser} />
      case 'swap-requests':
        return <SwapRequestsPage currentUser={currentUser} />
      case 'saved':
        return <SavedItemsPage currentUser={currentUser} />
      case 'history':
        return <HistoryPage currentUser={currentUser} />
      default:
        return (
          <div className="landing">
            <h1 className="landing-title">
              Swap for <em className="landing-placeholder">{options[index]}</em>
            </h1>
            <div className="search-container">
              <div className="search-bar">
                <input 
                  type="text" 
                  placeholder="Search for items or services..." 
                  className="search-input"
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button className="search-button" onClick={handleSearch}>
                  Search
                </button>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="app">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      {renderCurrentPage()}
    </div>
  )
}

export default App
