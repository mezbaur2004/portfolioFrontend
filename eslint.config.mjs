import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default [
    { ignores: ['.next/', 'public/'] },
    js.configs.recommended,
    react.configs.flat.recommended,
    reactHooks.configs['recommended-latest'],
    {
        files: ['**/*.{js,jsx,mjs}'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: globals.browser,
        },
        settings: { react: { version: 'detect' } },
        rules: {
            // Next.js compiles JSX without React in scope, and there are no
            // prop types in this project
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
        },
    },
];
