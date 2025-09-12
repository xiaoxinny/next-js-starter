    import { dirname } from 'path';
    import { fileURLToPath } from 'url';
    import js from '@eslint/js';
    import tsPlugin from '@typescript-eslint/eslint-plugin';
    import tsParser from '@typescript-eslint/parser';
    import globals from 'globals';
    import eslintPluginUnicorn from 'eslint-plugin-unicorn';
    import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';
    import eslintPluginN from 'eslint-plugin-n';
    import { FlatCompat } from '@eslint/eslintrc';

    const __filename = fileURLToPath(import.meta.url);
    const __dirname = dirname(__filename);

    const compat = new FlatCompat({ baseDirectory: __dirname });

    export default [
    {
        ignores: [
        "node_modules/**",
        ".next/**",
        "out/**",
        "build/**",
        "next-env.d.ts",
        ],
    },
    ...compat.extends('next/core-web-vitals', 'next/typescript'),
    {
        files: ['**/*.{js,jsx,cjs,mjs,ts,tsx}'],
        languageOptions: {
        parser: tsParser,
        parserOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
        },
        globals: { ...globals.node, ...globals.browser },
        },
        plugins: {
        unicorn: eslintPluginUnicorn,
        '@typescript-eslint': tsPlugin,
        },
        rules: {
        'unicorn/filename-case': ['error', { case: 'kebabCase' }],
        'prettier/prettier': 'error',
        ...tsPlugin.configs.recommended.rules,
        },
        extends: [js.configs.recommended],
    },
    {
        files: [
        'server/**/*.{js,ts}',
        'scripts/**/*.{js,ts}',
        'bin/**/*.{js,ts}',
        '**/*.{cjs,cts}'
        ],
        languageOptions: {
        parser: tsParser,
        parserOptions: {
            ecmaVersion: 'latest',
            sourceType: 'script',
        },
        globals: { ...globals.node },
        },
        plugins: {
        n: eslintPluginN,
        '@typescript-eslint': tsPlugin,
        },
        rules: {
        ...eslintPluginN.configs.recommended.rules,
        'n/no-missing-require': 'error',
        'n/no-process-exit': 'warn',
        'n/no-unpublished-bin': 'error',
        'unicorn/prefer-module': 'off',
        },
    },
    eslintPluginPrettierRecommended,
    ];