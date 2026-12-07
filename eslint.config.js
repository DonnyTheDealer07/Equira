import globals from 'globals'
import importPlugin, { createNodeResolver } from 'eslint-plugin-import-x'
import hooks from 'eslint-plugin-react-hooks'

export default [
  { ignores: ['**/dist/**', '.qa/**', '.media-work/**'] },
  {
    files: ['**/*.{js,mjs,jsx}'],
    plugins: { 'import-x': importPlugin },
    settings: {
      'import-x/resolver-next': [createNodeResolver({ extensions: ['.js', '.mjs', '.jsx', '.json', '.css'] })],
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
      'no-unreachable': 'error',
      'no-dupe-keys': 'error',
      'import-x/no-unresolved': 'error',
    },
  },
  {
    files: ['client/src/**/*.{js,jsx}'],
    languageOptions: { globals: globals.browser, parserOptions: { ecmaFeatures: { jsx: true } } },
    plugins: { 'react-hooks': hooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
    },
  },
  {
    files: ['eslint.config.js', 'client/vite.config.js', 'server/**/*.js', 'shared/**/*.js', 'scripts/**/*.mjs'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['scripts/browser-check.mjs', 'scripts/check-image-decode.mjs'],
    languageOptions: { globals: { document: 'readonly', innerWidth: 'readonly', innerHeight: 'readonly', Image: 'readonly' } },
  },
]
