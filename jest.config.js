module.exports = {
  verbose: true,
  transform: {
    // .babelrc is a stale Babel 6 config; use babel.config.js only
    '^.+\\.js$': ['babel-jest', { babelrc: false }]
  },
  // marked ships as ES modules only, so let babel-jest compile it too
  transformIgnorePatterns: ['/node_modules/(?!marked/)'],
  testMatch: [
    '**/tests/unit/**/*.spec.js'
  ]
}
