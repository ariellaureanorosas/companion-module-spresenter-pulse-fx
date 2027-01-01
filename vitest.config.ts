import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text'],
      include: ['src/**/*.ts'],
      // main.ts é a cola com o runtime do Companion (validada pelo build e
      // pelo companion-module-check); a lógica testável vive nos módulos.
      exclude: ['src/**/*.test.ts', 'src/main.ts', 'src/upgrades.ts'],
      thresholds: {
        statements: 90,
        branches: 75,
        functions: 85,
        lines: 95,
      },
    },
  },
});
