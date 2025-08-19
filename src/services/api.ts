import axios from 'axios';
import { BolusRequest, WarsawRequest, BolusResponse } from '../types/api';

// Use the current hostname for API calls, fallback to localhost
const API_BASE_URL = process.env.REACT_APP_API_URL || 
  (window.location.hostname === 'localhost' ? 'http://localhost:8080' : `http://${window.location.hostname}:8080`);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const bolusApi = {
  calculateBolus: async (request: BolusRequest): Promise<BolusResponse> => {
    const response = await api.post<BolusResponse>('/api/bolus/calculate', request);
    return response.data;
  },

  calculateWarsaw: async (request: WarsawRequest): Promise<BolusResponse> => {
    const response = await api.post<BolusResponse>('/api/warsaw/calculate', request);
    return response.data;
  },

  healthCheck: async (): Promise<string> => {
    const response = await api.get<string>('/hello');
    return response.data;
  },
};