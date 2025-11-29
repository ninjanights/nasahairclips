const API_URL = "http://localhost:8000/api";

// help sign up
export const signupHelper = async (data) => {
  const res = await fetch(`${API_URL}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// help log in
export const loginHelper = async (data) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
};

// help delete acc
export const deleteAccHelper = async (password) => {
  try {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API_URL}/auth/deleteaccount`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ password }),
    });
    return await res.json();
  } catch (e) {
    return { error: e.message };
  }
};

// avail ?
// username ?
export const helpUsernameAvailability = async (username) => {
  const res = await fetch(
    `${BASE_URL}/api/auth/checkusername?username=${encodeURIComponent(
      username
    )}`
  );
  return await res.json();
};

// email ?
export const helpEmailAvailability = async (email) => {
  const res = await fetch(
    `${BASE_URL}/api/auth/checkemail?email=${encodeURIComponent(email)}`
  );
  return await res.json();
};

// help add fav
export const addFavHelper = async (token, favData) => {
  if (!token) {
    throw new Error("No token found, please log in.");
  }
  const res = await fetch(`${API_URL}/favourites/addfavourites`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(favData),
  });
  return res.json();
};

// help remove 1 fav
export const removeFavHelper = async (token, favData) => {
  if (!token) throw new Error("No token found");

  const res = await fetch(`${API_URL}/favourites/removefavourite`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(favData),
  });

  if (!res.ok) {
    const errText = await res.text();
    console.log("server err", errText);
    throw new Error("failed to remove fav");
  }
  return res.json();
};

// help get fav list list
export const getFavHelper = async (token) => {
  // console.log(token, "tokkkk");
  if (!token) {
    throw new Error("No token found. Please log in.");
  }
  const res = await fetch(`${API_URL}/favourites/favouritelist`, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
  });
  // console.log(res, "res");
  if (!res.ok) {
    throw new Error(`Error fetching favourites: ${res.statusText}`);
  }
  const data = await res.json();
  // console.log("data", data);
  return data;
};

// email @
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";
// console.log("base url", BASE_URL);

// send OTP helper
export const helpSendOtp = async ({ email }) => {
  console.log(email, "eee");
  console.log(BASE_URL);
  const res = await fetch(`${BASE_URL}/email/sendotp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });

  console.log(res, "res");
  return await res.json();
};

// verify OTP
export const helpVerifyOtp = async (email, otp) => {
  const res = await fetch(`${BASE_URL}/email/verifyotp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, otp, }),
  });
  return await res.json();
};
