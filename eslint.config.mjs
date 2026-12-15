import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // Regra principal do projeto: textos ficam em src/content e src/config, nunca no componente.
    files: ['src/app/**/*.tsx', 'src/components/**/*.tsx'],
    rules: {
      'react/jsx-no-literals': ['error', { allowedStrings: ['·', '©', '/', '.', ','] }],
      'no-restricted-syntax': [
        'error',
        {
          selector:
            'JSXAttribute[name.name=/^(alt|aria-label|placeholder|title)$/] > Literal[value=/./]',
          message: 'Textos ficam em src/content, não no componente.',
        },
        {
          selector:
            'JSXAttribute[name.name=/^(href|src)$/] > Literal[value=/^(https?:|mailto:|tel:)/]',
          message: 'Links externos e contatos ficam em src/config/site.ts.',
        },
      ],
    },
  },
  globalIgnores(['.next/**', '.wrangler/**', 'out/**', 'next-env.d.ts']),
]);
