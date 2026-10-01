import axios from "axios";

const API_URL = "http://localhost:8080/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

export const saveTranslation = async ({
  recognizedText,
  translatedText,
  language,
  confidence,
}) => {
  const response = await axios.post(
    `${API_URL}/translations`,
    {
      recognizedText,
      translatedText,
      language,
      confidence,
    },
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const getTranslationHistory = async () => {
  const response = await axios.get(
    `${API_URL}/translations`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const updateTranslation = async ({
  id,
  translatedText,
  language,
}) => {
  const response = await axios.put(
    `${API_URL}/translations/${id}`,
    null,
    {
      params: {
        translatedText,
        language,
      },
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const deleteTranslation = async (id) => {
  const response = await axios.delete(
    `${API_URL}/translations/${id}`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

export const clearTranslationHistory = async () => {
  const response = await axios.delete(
    `${API_URL}/translations`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

