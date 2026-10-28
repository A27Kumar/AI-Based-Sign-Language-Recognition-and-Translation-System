import axios from "axios";

const API_URL = "http://localhost:8080/api/admin";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    throw new Error(
      "Authentication token not found. Please log in again."
    );
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// Dashboard statistics
export const getAdminDashboard = async () => {
  const response = await axios.get(`${API_URL}/dashboard`, {
    headers: getAuthHeaders(),
  });

  return response.data.data;
};

// All users
export const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/users`, {
    headers: getAuthHeaders(),
  });

  return response.data.data;
};

// Get user by ID
export const getUserById = async (id) => {
  const response = await axios.get(`${API_URL}/users/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data.data;
};

// Create user
export const createAdminUser = async (userData) => {
  const response = await axios.post(
    `${API_URL}/users`,
    userData,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data.data;
};

// Update user account status
export const updateAdminUserStatus = async (id, enabled) => {
  const response = await axios.patch(
    `${API_URL}/users/${id}/status`,
    null,
    {
      params: { enabled },
      headers: getAuthHeaders(),
    }
  );

  return response.data.data;
};

// Update user details
export const updateAdminUser = async (id, userData) => {
  const response = await axios.put(
    `${API_URL}/users/${id}`,
    userData,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data.data;
};

// All translations
export const getAllTranslations = async () => {
  const response = await axios.get(`${API_URL}/translations`, {
    headers: getAuthHeaders(),
  });

  return response.data.data;
};

// All feedback
export const getAllFeedback = async () => {
  const response = await axios.get(`${API_URL}/feedback`, {
    headers: getAuthHeaders(),
  });

  return response.data.data;
};

// Delete user
export const deleteAdminUser = async (id) => {
  const response = await axios.delete(`${API_URL}/users/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

// Delete translation
export const deleteAdminTranslation = async (id) => {
  const response = await axios.delete(`${API_URL}/translations/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

// Delete feedback
export const deleteAdminFeedback = async (id) => {
  const response = await axios.delete(`${API_URL}/feedback/${id}`, {
    headers: getAuthHeaders(),
  });

  return response.data;
};

// System logs
export const getAllLogs = async () => {
  const response = await axios.get(`${API_URL}/logs`, {
    headers: getAuthHeaders(),
  });

  return response.data.data;
};

