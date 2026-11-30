import { resolve } from "node:path";
import { defineConfig } from "vite";

// Two pages: the course (index.html) and the admin statistics page (admin.html).
export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        admin: resolve(__dirname, "admin.html"),
      },
    },
  },
});
