const TOKEN_KEY = "access_token";

export const saveAuth = (data) => {
  localStorage.setItem(TOKEN_KEY, data.access_token);
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const clearAuth = () => {
  localStorage.removeItem(TOKEN_KEY);
};
