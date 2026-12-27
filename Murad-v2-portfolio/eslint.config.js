import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig([
  globalIgnores([
    ".next",
    "node_modules",
    "legacy-backup",
    "legacy-vite",
    "src/Componets",
    "src/assets",
    "src/context",
    "src/hooks",
    "src/App.tsx",
    "src/main.tsx",
    "src/data/experience.ts",
    "src/data/project.ts",
    "src/data/skills.ts",
    "src/data/themePalette.ts"
  ]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [js.configs.recommended, tseslint.configs.recommended, reactHooks.configs.flat.recommended],
    languageOptions: {
      globals: globals.browser
    }
  }
]);
