import axios from "axios";

const API_URL = "http://localhost:8080/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

export const submitFeedback = async ({
  rating,
  comment,
}) => {
  const response = await axios.post(
    `${API_URL}/feedback`,
    {
      rating,
      comment,
    },
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const getMyFeedback = async () => {
  const response = await axios.get(
    `${API_URL}/feedback/my`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const getFeedbackById = async (id) => {
  const response = await axios.get(
    `${API_URL}/feedback/${id}`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const updateFeedback = async (
  id,
  { rating, comment }
) => {
  const response = await axios.put(
    `${API_URL}/feedback/${id}`,
    {
      rating,
      comment,
    },
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const deleteFeedback = async (id) => {
  const response = await axios.delete(
    `${API_URL}/feedback/${id}`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const clearAllFeedback = async () => {
  const response = await axios.delete(
    `${API_URL}/feedback`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};