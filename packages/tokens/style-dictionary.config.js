import StyleDictionary from 'style-dictionary';

StyleDictionary.registerFormat({
  name: 'typescript/nested',
  format: ({ dictionary }) => {
    const tokens = {};

    for (const token of dictionary.allTokens) {
      let current = tokens;

      for (const segment of token.path.slice(0, -1)) {
        if (!current[segment]) {
          current[segment] = {};
        }

        current = current[segment];
      }

      current[token.path.at(-1)] = token.$value;
    }

    return [
      '// This file is generated. Do not edit it manually.',
      '',
      `export const tokens = ${JSON.stringify(tokens, null, 2)} as const;`,
      '',
      'export default tokens;',
      '',
    ].join('\n');
  },
});

export default {
  source: ['src/tokens/**/*.json'],

  platforms: {
    css: {
      transformGroup: 'css',
      prefix: 'mont',
      buildPath: 'dist/css/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            outputReferences: true,
          },
        },
      ],
    },

    reactNative: {
      transformGroup: 'js',
      buildPath: 'dist/react-native/',
      files: [
        {
          destination: 'tokens.ts',
          format: 'typescript/nested',
        },
      ],
    },
  },
};
