import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000';

export const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const withAuth = (authorizationHeader?: string) =>
  authorizationHeader
    ? {
        headers: {
          Authorization: authorizationHeader,
        },
      }
    : undefined;

