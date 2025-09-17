//  src/store/module/user.ts
import { defineStore } from "pinia";

export const useUserStore = defineStore("user", () => {
  // 确保 token 是响应式的
  const token = ref<string>(uni.getStorageSync("token") || "");

  return {
    token,
  };
});
