import axios from "axios";

const AI_SERVICE_URL = "http://127.0.0.1:8000";

export const predictSign = async (imageFile) => {
  const formData = new FormData();
  formData.append("file", imageFile);

  const response = await axios.post(
    `${AI_SERVICE_URL}/predict`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

export const checkAIServiceHealth = async () => {
  const response = await axios.get(`${AI_SERVICE_URL}/health`);
  return response.data;
};