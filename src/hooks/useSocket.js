// src/hooks/useSocket.js
import { useEffect, useRef } from 'react';
import io from 'socket.io-client';

const useSocket = () => {
  const socketRef = useRef(null);

  useEffect(() => {
    // Get JWT from localStorage, cookies, or auth context
    const token = localStorage.getItem('token'); // or however you store it

    if (token) {
      const socket = io('http://localhost:3001', {
        auth: { token },
        withCredentials: true
      });

      socketRef.current = socket;

      socket.on('connect', () => {
        console.log('✅ Connected to chat server');
      });

      socket.on('connect_error', (err) => {
        console.error('Socket connection error:', err.message);
      });

      return () => {
        socket.disconnect();
      };
    }
  }, []);

  return socketRef.current;
};

export default useSocket;