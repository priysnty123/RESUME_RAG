import axios from 'axios';

// Ensure this matches your backend port (usually 3000 or 5000)
const API_URL = 'http://localhost:3000/api';

export const uploadFiles = async (resume: File, jd: File) => {
  const formData = new FormData();
  formData.append('resume', resume);
  formData.append('jd', jd);
  
  const response = await axios.post(`${API_URL}/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data; // Returns { resumeId, analysis }
};

export const askQuestion = async (resumeId: string, question: string, history: any[]) => {
  const response = await axios.post(`${API_URL}/chat`, {
    resumeId,
    question,
    history
  });
  return response.data; // Returns { answer }
};