const TOKEN_KEY = "JOB-TOKEN";

export function setToken(token: string) {
  uni.setStorageSync(TOKEN_KEY, token);
}

export function getToken(): string {
  return uni.getStorageSync(TOKEN_KEY) || "";
}

export function clearToken() {
  uni.removeStorageSync(TOKEN_KEY);
}

export function clarAll() {
  clearToken();
}
