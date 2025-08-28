module.exports = {
    root: true,
    parser: '@typescript-eslint/parser',
    parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
    env: { browser: true, node: true, es2022: true },
    extends: [
      'eslint:recommended',
      'plugin:@typescript-eslint/recommended',
      'plugin:vue/vue3-recommended',
      'prettier'
    ],
    plugins: ['@typescript-eslint', 'vue'],
    rules: {
      'vue/multi-word-component-names': 'off'
    }
  }
  