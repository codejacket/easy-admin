import tsParser from '@typescript-eslint/parser'
import perfectionist from 'eslint-plugin-perfectionist'
import unusedImports from 'eslint-plugin-unused-imports'
import pluginVue from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'

export function defineConfig() {
  return [
    {
      files: ['**/*.vue'],
      languageOptions: {
        parser: vueParser,
        parserOptions: {
          parser: tsParser,
        },
      },
    },
    {
      files: ['**/*.ts', '**/*.tsx'],
      languageOptions: {
        parser: tsParser,
      },
    },
    {
      files: ['**/*.js', '**/*.ts', '**/*.vue'],
      plugins: {
        vue: pluginVue,
        perfectionist,
        'unused-imports': unusedImports,
      },
      rules: {
        'unused-imports/no-unused-imports': 'error',
        'perfectionist/sort-imports': [
          'error',
          {
            groups: ['builtin', 'external', 'internal', ['parent', 'sibling', 'index'], 'object'],
            internalPattern: ['^@/'],
            newlinesBetween: 'always',
            type: 'natural',
          },
        ],
        'perfectionist/sort-exports': ['error', { type: 'natural' }],
        'vue/attribute-hyphenation': ['error', 'always', { ignore: [] }],
        'vue/block-order': [
          'error',
          {
            order: ['script', 'template', 'style'],
          },
        ],
        'vue/attributes-order': [
          'error',
          {
            order: [
              'DEFINITION',
              'LIST_RENDERING',
              'CONDITIONALS',
              'RENDER_MODIFIERS',
              'GLOBAL',
              ['UNIQUE', 'SLOT'],
              'TWO_WAY_BINDING',
              'OTHER_DIRECTIVES',
              'OTHER_ATTR',
              'EVENTS',
              'CONTENT',
            ],
            alphabetical: true,
          },
        ],
        'vue/prop-name-casing': ['error', 'camelCase'],
        'vue/require-default-prop': 'off',
        'vue/html-self-closing': [
          'error',
          {
            html: { void: 'always', normal: 'never', component: 'always' },
          },
        ],
      },
    },
  ]
}
