import api from './api';

class UserService {
  getUserProfile() {
    return api.get('/user/profile');
  }

  // Admin services
  getPendingUsers() {
    return api.get('/admin/users/pending');
  }

  getAllUsers() {
    return api.get('/admin/users');
  }

  approveUser(userId, status, comments) {
    return api.put(`/admin/users/${userId}/approve`, {
      status,
      comments
    });
  }

  getAdminStats() {
    return api.get('/admin/stats');
  }
}

export default new UserService();
