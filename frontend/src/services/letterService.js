import axios from "axios";

const API_URL = "http://localhost:8000/api/letters";

export const sendLetterOtpHelper = (email) => {
  return axios.post(`${API_URL}/sendletterotp`, {
    email,
  });
};

export const verifyLetterOtpHelper = (email, otp) => {
  return axios.post(`${API_URL}/verifyletterotp`, {
    email,
    otp,
  });
};
export const subscribeLetterHelper = (token) => {
  return axios.post(
    `${API_URL}/subscribeletter`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const unsubscribeLetterHelper = (token) => {
  return axios.post(
    `${API_URL}/unsubscribeletter`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const getLetterInfoHelper = async (token) => {
  return axios.get(`${API_URL}/letterstatus`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
