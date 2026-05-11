import axios from 'axios';
import { io } from 'socket.io-client';
import { useAuthStore, useAppStore } from '../store/useStore';

const api = axios.create({
  baseURL: '/api',
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Real-time Event Streaming
export const socket = io('/', { autoConnect: false });

export const initSocket = (userId: string) => {
  if (!socket.connected) {
    socket.connect();
    socket.emit('join', userId);

    socket.on('job:completed', ({ jobId, result }) => {
      const { setTasks, tasks } = useAppStore.getState();
      setTasks(tasks.map(t => t.id === jobId ? { ...t, status: 'completed', result } : t));
    });

    socket.on('job:failed', ({ jobId }) => {
      const { setTasks, tasks } = useAppStore.getState();
      setTasks(tasks.map(t => t.id === jobId ? { ...t, status: 'failed' } : t));
    });
  }
};

export default api;
