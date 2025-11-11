// import axios from "axios";
 
// const API_BASE_URL = "http://localhost:9092/api/auth";
 
// export const loginUser = async (credentials) => {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/login`, credentials);
//     return response.data;
//   } catch (error) {
//     throw error.response?.data?.message || "Login failed. Please try again.";
//   }
// };
 
// export const registerUser = async (data) => {
//   try {
//     const response = await axios.post(`${API_BASE_URL}/register`, data);
//     return response.data;
//   } catch (error) {
//     throw error.response?.data?.message || "Registration failed. Please try again.";
//   }
// };


import axios from "axios";
 
const API_URL = "http://localhost:9092/api/auth";
 
export const loginUser = async (username, password) => {
  try {
    const response = await axios.post(`${API_URL}/login`, {
      username, // ✅ must match backend LoginRequest field
      password, // ✅ must match backend LoginRequest field
    });
    return response.data;
  } catch (error) {
    console.error("Login API Error:", error);
    throw error.response?.data || "Invalid response from server";
  }
};
 
export const registerUser = async (userData) => {
  try {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  } catch (error) {
    console.error("Register API Error:", error);
    throw error.response?.data || "Registration failed";
  }
};