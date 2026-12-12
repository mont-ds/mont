import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import tseslint from 'typescript-eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig(
  {
    ignores: [
      '**/dist/**',
      '**/node_modules/**',
      '**/coverage/**',
      '**/storybook-static/**',
      '**/tests/output/**',
    ],
  },

  {
    files: ['packages/tokens/build.mjs'],
    languageOptions: {
      globals: {
        URL: 'readonly',
        console: 'readonly',
        process: 'readonly',
      },
    },
  },

  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['packages/react/**/*.{ts,tsx}', 'apps/storybook/**/*.{ts,tsx}'],
    ...react.configs.flat.recommended,
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  {
    files: ['packages/react/**/*.{ts,tsx}', 'apps/storybook/**/*.{ts,tsx}'],
    ...reactHooks.configs.flat.recommended,
  },
);
