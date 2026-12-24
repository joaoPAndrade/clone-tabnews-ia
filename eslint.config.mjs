import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import vitest from '@vitest/eslint-plugin';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  prettier,
  {
    files: ['tests/**/*.js'],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-mocks-import': 'error',
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          mock: 'Mocks não são permitidos nos testes (AGENTS.md).',
          doMock: 'Mocks não são permitidos nos testes (AGENTS.md).',
          fn: 'Mocks não são permitidos nos testes (AGENTS.md).',
          spyOn: 'Mocks não são permitidos nos testes (AGENTS.md).',
          stubGlobal: 'Mocks não são permitidos nos testes (AGENTS.md).',
        },
      ],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
