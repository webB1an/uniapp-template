// src/store/index.ts
import { createPinia } from "pinia";
import type { App } from "vue";

const store = createPinia();
// 注册 Pinia
export function setupStore(app: App<Element>) {
  app.use(store); // 全局注册 Pinia
}

export * from "./modules/user";

export { store };

