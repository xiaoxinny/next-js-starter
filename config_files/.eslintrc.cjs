module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: './tsconfig.json',
  },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended',
  ],
  plugins: ['@typescript-eslint', 'unicorn', 'prettier'],
  rules: {
    // Core Unicorn rules for cleanliness & safety
    'unicorn/better-regex': 'warn',                // Cleaner regex
    'unicorn/explicit-length-check': 'warn',       // Avoid truthy/falsy length
    'unicorn/new-for-builtins': 'error',           // Safe object instantiation
    'unicorn/no-for-loop': 'warn',                 // Prefer array methods
    'unicorn/no-nested-ternary': 'warn',           // Improves readability
    'unicorn/prefer-module': 'off',                // Optional: enable if using ESM fully

    // Project-specific rules
    'filenames/match-regex': [2, '^[0-9a-z-.]+$', true],
    'no-process-env': 'error'
  },
  ignorePatterns: [
    'dist/',
    'node_modules/',
    '.eslintrc.cjs'
  ],
};
