// Jest config. (.cjs so it stays CommonJS even though package.json is "module".)
module.exports = {
  testEnvironment: "jsdom", // gives tests a fake browser DOM
  setupFilesAfterEnv: ["<rootDir>/src/test/setupTests.js"],
  moduleNameMapper: {
    // CSS imports mean nothing in a test — stub them out
    "\\.(css|less|scss)$": "identity-obj-proxy",
  },
  // babel-jest (via babel.config.cjs) transforms every .js/.jsx before running
};
