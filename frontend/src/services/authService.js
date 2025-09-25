import api from './api';

class AuthService {
  login(username, password) {
    return api
      .post('/auth/login', {
        username,
        password,
      })
      .then((response) => {
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('user', JSON.stringify(response.data));
        }
        return response.data;
      });
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  register(userData) {
    return api.post('/auth/register', userData);
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch (error) {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        return null;
      }
    }
    return null;
  }

  isAuthenticated() {
    const token = localStorage.getItem('token');
    return !!token;
  }

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === 'ADMIN';
  }
}

export default new AuthService();
