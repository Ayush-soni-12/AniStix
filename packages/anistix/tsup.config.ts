import { defineConfig } from "tsup";

export default defineConfig({
  loader: { ".webp": "dataurl" },
});
