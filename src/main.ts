import { createSSRApp } from "vue";

import setupPlugins from "@/plugins";
import { setupStore } from "@/store";
import "@/styles/global.scss";

import App from "./App.vue";

export function createApp() {
  const app = createSSRApp(App);
  setupStore(app);
  app.use(setupPlugins);
  return {
    app,
  };
}
