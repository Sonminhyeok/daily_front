import api from './api';

export const bodyRecordService = {
  // 기록 생성
  createRecord: async (recordData) => {
    const response = await api.post('/body-records', recordData);
    return response.data;
  },

  // 기록 수정
  updateRecord: async (recordId, recordData) => {
    const response = await api.put(`/body-records/${recordId}`, recordData);
    return response.data;
  },

  // 특정 기록 조회
  getRecord: async (recordId) => {
    const response = await api.get(`/body-records/${recordId}`);
    return response.data;
  },

  // 특정 날짜 기록 조회
  getRecordByDate: async (date) => {
    const response = await api.get(`/body-records/date/${date}`);
    return response.data;
  },

  // 모든 기록 조회
  getAllRecords: async () => {
    const response = await api.get('/body-records');
    return response.data;
  },

  // 기간별 기록 조회
  getRecordsByPeriod: async (startDate, endDate) => {
    const response = await api.get('/body-records/period', {
      params: { startDate, endDate }
    });
    return response.data;
  },

  // 통계 조회
  getStats: async () => {
    const response = await api.get('/body-records/stats');
    return response.data;
  },

  // 기록 삭제
  deleteRecord: async (recordId) => {
    const response = await api.delete(`/body-records/${recordId}`);
    return response.data;
  },
};
