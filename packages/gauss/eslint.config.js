const tseslint = require('typescript-eslint')
const react = require('eslint-plugin-react')
const reactHooks = require('eslint-plugin-react-hooks')
const jsxA11y = require('eslint-plugin-jsx-a11y')
const globals = require('globals')

/** @type {import('eslint').Linter.Config[]} */
module.exports = [
  { ignores: ['eslint.config.js'] },
  ...tseslint.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  reactHooks.configs.flat.recommended,
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { 'jsx-a11y': jsxA11y },
    settings: {
      react: { version: '19' },
    },
    rules: {
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/aria-props': 'warn',
      'jsx-a11y/aria-proptypes': 'warn',
      'jsx-a11y/aria-unsupported-elements': 'warn',
      'jsx-a11y/role-has-required-aria-props': 'warn',
      'jsx-a11y/role-supports-aria-props': 'warn',
      'react-hooks/set-state-in-effect': 'off',
      'react/jsx-sort-props': [
        'warn',
        { callbacksLast: true, shorthandFirst: true, reservedFirst: true },
      ],
    },
  },
  // Atomic design layer import restrictions
  {
    files: ['src/components/atoms/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@rkr/gauss/components/atoms/**',
                '@rkr/gauss/components/molecules/**',
                '@rkr/gauss/components/organisms/**',
                '@rkr/gauss/components/templates/**',
              ],
              message: 'Atoms cannot import from any component layer.',
            },
            {
              group: ['../**'],
              message: 'Atoms must not use relative cross-folder imports.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/molecules/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '@rkr/gauss/components/molecules/**',
                '@rkr/gauss/components/organisms/**',
                '@rkr/gauss/components/templates/**',
              ],
              message:
                'Molecules cannot import from the same or higher layers.',
            },
            {
              group: ['@rkr/gauss/components/*/*/components/**'],
              message:
                'Molecules cannot import internal subcomponents of other components.',
            },
            {
              group: ['../../atoms/**'],
              message: 'Molecules must use the @rkr/gauss package to import atoms.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/components/organisms/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@rkr/gauss/components/organisms/**', '@rkr/gauss/components/templates/**'],
              message:
                'Organisms cannot import from the same or higher layers.',
            },
            {
              group: ['@rkr/gauss/components/*/*/components/**'],
              message:
                'Organisms cannot import internal subcomponents of other components.',
            },
            {
              group: ['../../molecules/**', '../../atoms/**'],
              message:
                'Organisms must use the @rkr/gauss package to import atoms and molecules.',
            },
          ],
        },
      ],
    },
  },
]
