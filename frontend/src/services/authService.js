import api from './api';

export const authService = {
  login: async (credentials) => {
    // Mocking login for demo purposes if backend is not available
    try {
      const response = await api.post('/auth/login', credentials);
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock login');
      if (credentials.email === 'admin@datashield.com' && credentials.password === 'password') {
        return { token: 'mock-token', user: { id: '1', name: 'Admin User', email: credentials.email } };
      }
      throw new Error('Invalid credentials');
    }
  },
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.warn('Backend not available, using mock register');
      return { token: 'mock-token', user: { id: '2', name: userData.username, email: userData.email } };
    }
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};
