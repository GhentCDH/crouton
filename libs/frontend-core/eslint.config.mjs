import baseConfig from '../../eslint.config.mjs';

// Framework-free: Vue/Angular/HTTP-client/rendering code lives in the bindings or in libs/elements.
const FORBIDDEN = ['vue', 'vue-router', 'vee-validate', 'axios', 'lit', '@angular/*', '@jsonforms/vue'];

export default [
  ...baseConfig,
  {
    files: ['**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: FORBIDDEN.map((name) => ({
            group: [name, `${name}/*`],
            message: '@crouton/frontend-core must stay framework-free (see plans/FRAMEWORK_AGNOSTIC_FRONTEND_PLAN.md).',
          })),
        },
      ],
    },
  },
];
