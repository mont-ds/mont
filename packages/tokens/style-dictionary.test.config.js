import config from './style-dictionary.config.js';

export default {
  ...config,

  source: ['tests/fixtures/sample.json'],

  platforms: {
    css: {
      ...config.platforms.css,
      buildPath: 'tests/output/css/',
    },

    reactNative: {
      ...config.platforms.reactNative,
      buildPath: 'tests/output/react-native/',
    },
  },
};
