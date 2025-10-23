import api from './api';

export const authService = {
  // 회원가입
  signUp: async (userData) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },

  // 로그인
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    const { accessToken, refreshToken, userId, email, name, role } = response.data;
    
    // 토큰 저장
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
    localStorage.setItem('user', JSON.stringify({ userId, email, name, role }));
    
    return response.data;
  },

  // 로그아웃
  logout: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  },

  // 현재 로그인 사용자 정보
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  // 로그인 여부 확인
  isAuthenticated: () => {
    return !!localStorage.getItem('accessToken');
  },

  // 이메일 중복 확인
  checkEmail: async (email) => {
    const response = await api.get(`/auth/check-email?email=${email}`);
    return response.data;
  },
};
