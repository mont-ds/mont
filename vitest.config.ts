import { defineConfig } from 'vitest/config';
import { reactNative } from 'vitest-native';

export default defineConfig({
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'core',
          include: [
            'packages/core/src/**/*.{test,spec}.{ts,tsx}',
            'packages/core/tests/**/*.{test,spec}.{ts,tsx}',
          ],
          environment: 'node',
        },
      },
      {
        extends: true,
        test: {
          name: 'react',
          include: [
            'packages/react/src/**/*.{test,spec}.{ts,tsx}',
            'packages/react/tests/**/*.{test,spec}.{ts,tsx}',
          ],
          environment: 'jsdom',
          setupFiles: ['packages/react/tests/setup.ts'],
        },
      },
      {
        extends: true,
        root: './packages/react-native',
        plugins: [reactNative()],
        test: {
          name: 'react-native',
          include: ['src/**/*.{test,spec}.{ts,tsx}', 'tests/**/*.{test,spec}.{ts,tsx}'],
          environment: 'node',
        },
      },
    ],
    passWithNoTests: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['packages/*/src/**/*.{ts,tsx}'],
      exclude: ['**/*.d.ts', '**/*.test.{ts,tsx}', '**/*.spec.{ts,tsx}'],
    },
  },
});
