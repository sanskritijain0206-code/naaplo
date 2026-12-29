import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  { files: ["public/**/*.js"], languageOptions: { globals: globals.browser } },
  { ignores: ["node_modules/"] },
  {
    files: ["src/**/*.js", "test/**/*.js", "eslint.config.js"],
    languageOptions: { globals: globals.node },
  },
];
