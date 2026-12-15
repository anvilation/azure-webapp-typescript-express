// @ts-check
import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';

// Replaces the deprecated tslint.json; rules carried over where ESLint has an equivalent.
export default tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  {
    rules: {
      'curly': 'error',
      'eqeqeq': ['error', 'always', { null: 'ignore' }],
      'guard-for-in': 'error',
      'max-len': ['error', { code: 200 }],
      'no-bitwise': 'error',
      'no-console': ['error', { allow: ['log', 'warn', 'error'] }],
      'no-eval': 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      'quotes': ['error', 'single', { avoidEscape: true }],
      'radix': 'error',
      'semi': ['error', 'always'],
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-require-imports': 'off',
      '@typescript-eslint/no-unused-vars': ['error', { args: 'none' }],
    },
  },
);
