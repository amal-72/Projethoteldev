import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Platform } from 'react-native';

import Constants from 'expo-constants';

// Dynamically determine the host IP
const getBaseUrl = () => {
  if (Platform.OS === 'web') return 'http://localhost:3000';

  // Use local IP for mobile on same network
  return 'http://172.20.10.2:3000';
};

const API_URL = getBaseUrl();

console.log('🔗 API_URL Configured:', API_URL);

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add the JWT token to every request
api.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error attaching token', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
