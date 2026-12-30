const KEY = "token";

export const getToken = () => localStorage.getItem(KEY);
export const setToken = (token) => localStorage.setItem(KEY, token);
export const removeToken = () => localStorage.removeItem(KEY);

export const getUsername = () => {
  try {
    const payload = getToken().split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)).username;
  } catch {
    return "";
  }
};
