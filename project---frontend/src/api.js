const API_URL = "http://localhost:5000"; // your backend server

export const registerUser = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password }),
    credentials: "include" // important for cookies/session
  });
  return res.json();
};

export const loginUser = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password }),
    credentials: "include"
  });
  return res.json();
};

export const logoutUser = async () => {
  await fetch(`${API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include"
  });
};

export const getSession = async () => {
  const res = await fetch(`${API_URL}/auth/session`, {
    credentials: "include"
  });
  return res.json();
};