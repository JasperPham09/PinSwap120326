module.exports = {
  root: true,
  extends: '@react-native',
  overrides: [
    {
      files: ['babel.config.js'],
      rules: {
        'node/no-missing-require': 'off',
        'import/no-extraneous-dependencies': 'off',
      },
    },
  ],
  settings: {
    'import/core-modules': ['react-native-reanimated/plugin'],
  },
};
