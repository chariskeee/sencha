import { useState } from 'react';
import './MyProfilePage.css';

const MyProfilePage = ({ currentUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    username: currentUser.username,
    email: currentUser.email,
    bio: currentUser.profileInfo?.bio || '',
    location: currentUser.profileInfo?.location || '',
    degree: currentUser.profileInfo?.degree || '',
    year: currentUser.profileInfo?.year || '',
    interests: currentUser.profileInfo?.interests || [],
    skills: currentUser.profileInfo?.skills || [],
    tutoring: currentUser.profileInfo?.tutoring || [],
    avatar: currentUser.profileInfo?.avatar || ''
  });

  // Handle edit toggle
  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (!isEditing) {
      // Reset form data when starting to edit
      setProfileData({
        username: currentUser.username,
        email: currentUser.email,
        bio: currentUser.profileInfo?.bio || '',
        location: currentUser.profileInfo?.location || '',
        degree: currentUser.profileInfo?.degree || '',
        year: currentUser.profileInfo?.year || '',
        interests: currentUser.profileInfo?.interests || [],
        skills: currentUser.profileInfo?.skills || [],
        tutoring: currentUser.profileInfo?.tutoring || [],
        avatar: currentUser.profileInfo?.avatar || ''
      });
    }
  };

  // Handle save profile
  const handleSaveProfile = () => {
    // Update user profile info
    if (!currentUser.profileInfo) {
      currentUser.profileInfo = {};
    }
    
    currentUser.profileInfo.bio = profileData.bio;
    currentUser.profileInfo.location = profileData.location;
    currentUser.profileInfo.degree = profileData.degree;
    currentUser.profileInfo.year = profileData.year;
    currentUser.profileInfo.interests = profileData.interests;
    currentUser.profileInfo.skills = profileData.skills;
    currentUser.profileInfo.tutoring = profileData.tutoring;
    currentUser.profileInfo.avatar = profileData.avatar;
    
    // Update username and email if they changed
    if (profileData.username !== currentUser.username) {
      currentUser.username = profileData.username;
    }
    if (profileData.email !== currentUser.email) {
      currentUser.email = profileData.email;
    }
    
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  // Handle cancel edit
  const handleCancelEdit = () => {
    setIsEditing(false);
    setProfileData({
      username: currentUser.username,
      email: currentUser.email,
      bio: currentUser.profileInfo?.bio || '',
      location: currentUser.profileInfo?.location || '',
      degree: currentUser.profileInfo?.degree || '',
      year: currentUser.profileInfo?.year || '',
      interests: currentUser.profileInfo?.interests || [],
      skills: currentUser.profileInfo?.skills || [],
      tutoring: currentUser.profileInfo?.tutoring || [],
      avatar: currentUser.profileInfo?.avatar || ''
    });
  };

  // Handle input change
  const handleInputChange = (field, value) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle tags change
  const handleTagsChange = (field, value) => {
    const tags = value.split(',').map(tag => tag.trim()).filter(tag => tag);
    setProfileData(prev => ({
      ...prev,
      [field]: tags
    }));
  };

  // Handle adding a single tag
  const handleAddTag = (field, tagValue) => {
    if (tagValue.trim()) {
      setProfileData(prev => ({
        ...prev,
        [field]: [...prev[field], tagValue.trim()]
      }));
    }
  };

  // Handle removing a tag
  const handleRemoveTag = (field, tagIndex) => {
    setProfileData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, index) => index !== tagIndex)
    }));
  };

  // Handle tag input key press
  const handleTagInputKeyPress = (field, e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const tagValue = e.target.value.trim();
      if (tagValue) {
        handleAddTag(field, tagValue);
        e.target.value = '';
      }
    }
  };

  // Handle follow button
  const handleFollow = () => {
    alert('Follow functionality would be implemented here');
  };

  // Handle message button
  const handleMessage = () => {
    alert('Message functionality would be implemented here');
  };

  // Handle referrals
  const handleReferrals = () => {
    alert('Referrals functionality would be implemented here');
  };

  return (
    <div className="my-profile-page">
      <div className="profile-container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-image">
            {isEditing ? (
              <div className="avatar-edit">
                <div className="avatar-preview">
                  {profileData.avatar ? (
                    <img src={profileData.avatar} alt="Profile" className="avatar-image" />
                  ) : (
                    <div className="default-avatar">
                      {profileData.username.charAt(0).toUpperCase()}
                    </div>
                  )}
                </div>
                <input
                  type="url"
                  value={profileData.avatar}
                  onChange={(e) => handleInputChange('avatar', e.target.value)}
                  placeholder="Avatar URL"
                  className="avatar-input"
                />
              </div>
            ) : (
              <div className="avatar-display">
                {currentUser.profileInfo?.avatar ? (
                  <img src={currentUser.profileInfo.avatar} alt="Profile" className="avatar-image" />
                ) : (
                  <div className="default-avatar">
                    {currentUser.username.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="profile-details">
            {isEditing ? (
              <div className="profile-edit-form">
                <div className="form-group">
                  <label>Name</label>
                  <input
                    type="text"
                    value={profileData.username}
                    onChange={(e) => handleInputChange('username', e.target.value)}
                    className="form-input"
                  />
                </div>
                
                <div className="form-row">
                  <div className="form-group">
                    <label>Degree</label>
                    <input
                      type="text"
                      value={profileData.degree}
                      onChange={(e) => handleInputChange('degree', e.target.value)}
                      placeholder="e.g., Computer Science"
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Year</label>
                    <input
                      type="text"
                      value={profileData.year}
                      onChange={(e) => handleInputChange('year', e.target.value)}
                      placeholder="e.g., 2024"
                      className="form-input"
                    />
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    value={profileData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    placeholder="Tell us about yourself..."
                    className="form-textarea"
                    rows="3"
                  />
                </div>
              </div>
            ) : (
              <div className="profile-display">
                <h2 className="profile-name">{currentUser.username}</h2>
                <p className="profile-degree">
                  {currentUser.profileInfo?.degree || 'Degree'} ({currentUser.profileInfo?.year || 'Year'})
                </p>
                {currentUser.profileInfo?.bio && (
                  <p className="profile-bio">{currentUser.profileInfo.bio}</p>
                )}
              </div>
            )}
          </div>

          <div className="profile-actions">
            <div className="joined-date">
              <p>Joined {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long' 
              })}</p>
            </div>
            <div className="action-buttons">
              <button onClick={handleFollow} className="btn btn-follow">
                Follow
              </button>
              <button onClick={handleMessage} className="btn btn-message">
                Message
              </button>
              <button onClick={handleReferrals} className="btn btn-referrals">
                Referrals
              </button>
            </div>
            {isEditing && (
              <div className="edit-actions">
                <button onClick={handleSaveProfile} className="btn btn-primary">
                  Save Changes
                </button>
                <button onClick={handleCancelEdit} className="btn btn-secondary">
                  Cancel
                </button>
              </div>
            )}
            {!isEditing && (
              <button onClick={handleEditToggle} className="btn btn-edit">
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Three Columns Section */}
        <div className="columns-section">
          <div className="column">
            <h3 className="column-title">I'm interested in...</h3>
            {isEditing ? (
              <div className="tags-edit">
                <div className="tags-input-container">
                  <input
                    type="text"
                    placeholder="Add an interest..."
                    className="tag-input"
                    onKeyPress={(e) => handleTagInputKeyPress('interests', e)}
                  />
                  <button 
                    type="button"
                    className="add-tag-btn"
                    onClick={() => {
                      const input = document.querySelector('.tag-input');
                      if (input.value.trim()) {
                        handleAddTag('interests', input.value);
                        input.value = '';
                      }
                    }}
                  >
                    +
                  </button>
                </div>
                <div className="current-tags">
                  {profileData.interests.map((interest, index) => (
                    <span key={index} className="tag interest-tag editable-tag">
                      {interest}
                      <button 
                        className="remove-tag-btn"
                        onClick={() => handleRemoveTag('interests', index)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <small className="form-help">Press Enter or comma to add tags</small>
              </div>
            ) : (
              <div className="tags-display">
                {currentUser.profileInfo?.interests && currentUser.profileInfo.interests.length > 0 ? (
                  <div className="tags-list">
                    {currentUser.profileInfo.interests.map((interest, index) => (
                      <span key={index} className="tag interest-tag">{interest}</span>
                    ))}
                  </div>
                ) : (
                  <p className="no-tags">No interests added yet</p>
                )}
              </div>
            )}
          </div>

          <div className="column">
            <h3 className="column-title">I can swap my skills...</h3>
            {isEditing ? (
              <div className="tags-edit">
                <div className="tags-input-container">
                  <input
                    type="text"
                    placeholder="Add a skill..."
                    className="tag-input"
                    onKeyPress={(e) => handleTagInputKeyPress('skills', e)}
                  />
                  <button 
                    type="button"
                    className="add-tag-btn"
                    onClick={() => {
                      const input = document.querySelectorAll('.tag-input')[1];
                      if (input.value.trim()) {
                        handleAddTag('skills', input.value);
                        input.value = '';
                      }
                    }}
                  >
                    +
                  </button>
                </div>
                <div className="current-tags">
                  {profileData.skills.map((skill, index) => (
                    <span key={index} className="tag skill-tag editable-tag">
                      {skill}
                      <button 
                        className="remove-tag-btn"
                        onClick={() => handleRemoveTag('skills', index)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <small className="form-help">Press Enter or comma to add tags</small>
              </div>
            ) : (
              <div className="tags-display">
                {currentUser.profileInfo?.skills && currentUser.profileInfo.skills.length > 0 ? (
                  <div className="tags-list">
                    {currentUser.profileInfo.skills.map((skill, index) => (
                      <span key={index} className="tag skill-tag">{skill}</span>
                    ))}
                  </div>
                ) : (
                  <p className="no-tags">No skills added yet</p>
                )}
              </div>
            )}
          </div>

          <div className="column">
            <h3 className="column-title">I can tutor...</h3>
            {isEditing ? (
              <div className="tags-edit">
                <div className="tags-input-container">
                  <input
                    type="text"
                    placeholder="Add a subject..."
                    className="tag-input"
                    onKeyPress={(e) => handleTagInputKeyPress('tutoring', e)}
                  />
                  <button 
                    type="button"
                    className="add-tag-btn"
                    onClick={() => {
                      const input = document.querySelectorAll('.tag-input')[2];
                      if (input.value.trim()) {
                        handleAddTag('tutoring', input.value);
                        input.value = '';
                      }
                    }}
                  >
                    +
                  </button>
                </div>
                <div className="current-tags">
                  {profileData.tutoring.map((subject, index) => (
                    <span key={index} className="tag tutoring-tag editable-tag">
                      {subject}
                      <button 
                        className="remove-tag-btn"
                        onClick={() => handleRemoveTag('tutoring', index)}
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <small className="form-help">Press Enter or comma to add tags</small>
              </div>
            ) : (
              <div className="tags-display">
                {currentUser.profileInfo?.tutoring && currentUser.profileInfo.tutoring.length > 0 ? (
                  <div className="tags-list">
                    {currentUser.profileInfo.tutoring.map((subject, index) => (
                      <span key={index} className="tag tutoring-tag">{subject}</span>
                    ))}
                  </div>
                ) : (
                  <p className="no-tags">No tutoring subjects added yet</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Current Listings Section */}
        <div className="current-listings-section">
          <h3 className="section-title">Current Listings</h3>
          <div className="listings-grid">
            {currentUser.getActiveListedItems().length > 0 ? (
              currentUser.getActiveListedItems().map((item) => (
                <div key={item.id} className="listing-card">
                  <div className="listing-header">
                    <div className="listing-type-badge">
                      {item.type}
                    </div>
                    <div className="listing-status">
                      {item.sold ? 'SOLD' : 'ACTIVE'}
                    </div>
                  </div>
                  
                  <div className="listing-content">
                    <h4 className="listing-title">{item.title}</h4>
                    <p className="listing-description">{item.description}</p>
                    
                    <div className="listing-meta">
                      <span className="listing-date">
                        Posted {item.getTimeSincePosted()}
                      </span>
                    </div>
                    
                    {item.additionalInfo && Object.keys(item.additionalInfo).length > 0 && (
                      <div className="listing-details">
                        {Object.entries(item.additionalInfo).slice(0, 2).map(([key, value]) => (
                          <div key={key} className="detail-item">
                            <span className="detail-label">{key}:</span>
                            <span className="detail-value">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="listing-actions">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => {
                        // Navigate to edit listing
                        alert('Navigate to edit listing');
                      }}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        // Navigate to view listing
                        alert('View listing details');
                      }}
                    >
                      View
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-listings">
                <div className="empty-icon">📝</div>
                <h4>No current listings</h4>
                <p>Start by creating your first listing to showcase what you can offer!</p>
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    // Navigate to post page
                    alert('Navigate to Post page');
                  }}
                >
                  Create Listing
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfilePage;
