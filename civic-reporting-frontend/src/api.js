import axios from "axios";

// The live, public URL of your deployed backend is now read from an environment variable.
// This makes your code more secure and portable.
const API_URL = import.meta.env.VITE_API_URL;

// Create a pre-configured instance of axios
const api = axios.create({
  baseURL: API_URL,
});

// Use an interceptor to automatically add the Authorization header to requests
// This is a powerful feature that runs before every single request is sent.
api.interceptors.request.use(
  (config) => {
    // 1. Get the token from localStorage
    const token = localStorage.getItem("token");

    // 2. If a token exists, add it to the request's Authorization header
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // 3. Return the modified request configuration to be sent
    return config;
  },
  (error) => {
    // Handle any errors that might occur during the request setup
    return Promise.reject(error);
  }
);

export default api;