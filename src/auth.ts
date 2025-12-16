const ACCESS_TOKEN_KEY = "access_token";

export const auth = {
  set(token: string) {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  },
  get() {
    return localStorage.getItem(ACCESS_TOKEN_KEY) || "";
  },
  clear() {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
  },
  isAuthed() {
    return Boolean(localStorage.getItem(ACCESS_TOKEN_KEY));
  },
};