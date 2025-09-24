import apiService from './apiService';

const authService = {
  async login(email, password) {
    return apiService.post('/users/login', { email, password });
  },

  async register(name, email, password) {
    return apiService.post('/users', { name, email, password });
  },

  async getProfile() {
    // Assuming a /me or /profile endpoint that uses the token to get user info
    return apiService.get('/users/me');
  },
};

export default authService;
