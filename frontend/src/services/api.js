const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:3001';

class ApiService {
  constructor() {
    this.baseURL = API_BASE;
  }

  // Get auth token from localStorage
  getToken() {
    return localStorage.getItem('token');
  }

  // Get current user from localStorage
  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  // Set auth data
  setAuth(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  // Clear auth data
  clearAuth() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // Make HTTP request with auth headers
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = this.getToken();
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`);
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(email, password) {
    const data = await this.request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    this.setAuth(data.token, data.user);
    return data;
  }

  async signup(firstname, lastname, email, password) {
    const data = await this.request('/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ firstname, lastname, email, password }),
    });
    this.setAuth(data.token, data.user);
    return data;
  }

  // Categories endpoints
  async getCategories() {
    return this.request('/api/categories');
  }

  async seedCategories() {
    return this.request('/api/categories/seed', { method: 'POST' });
  }

  // Listings endpoints
  async getListings() {
    return this.request('/api/listings');
  }

  async getListing(id) {
    return this.request(`/api/listings/${id}`);
  }

  async createListing(title, description, category) {
    const user = this.getCurrentUser();
    if (!user) throw new Error('User must be logged in');
    
    return this.request('/api/listings', {
      method: 'POST',
      body: JSON.stringify({ title, description, user: user._id, category }),
    });
  }

  async updateListing(id, title, description, category) {
    return this.request(`/api/listings/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ title, description, category }),
    });
  }

  async deleteListing(id) {
    return this.request(`/api/listings/${id}`, { method: 'DELETE' });
  }

  async searchListings(query) {
    return this.request('/api/listings/query', {
      method: 'POST',
      body: JSON.stringify({ query }),
    });
  }

  // Users endpoints
  async getUsers() {
    return this.request('/api/users');
  }

  async getUser(id) {
    return this.request(`/api/users/${id}`);
  }


  // Health check
  async healthCheck() {
    return this.request('/api/health');
  }
}

export default new ApiService();
