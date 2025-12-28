import { defineConfig } from "@rsbuild/core";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  //allow html raw
  tools: {
    rspack: (config) => {
      config.module.rules?.push({
        test: /\.html$/,
        type: "asset/source", // Treats file content as a string
      });
    },
  },
});
