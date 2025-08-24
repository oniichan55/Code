/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

import type { Config } from "jest";

const config: Config = {
  // Automatically clear mock calls, instances, contexts and results before every test
  clearMocks: true,

  // Indicates whether the coverage information should be collected while executing the test
  collectCoverage: true,

  // The directory where Jest should output its coverage files
  coverageDirectory: "coverage",

  // Indicates which provider should be used to instrument code for coverage
  coverageProvider: "v8",

  // A preset that is used as a base for Jest's configuration
  preset: "ts-jest/presets/default-esm", // <-- Alterado/Adicionado

  // A list of paths to modules that run some code to configure or set up the testing framework before each test
  setupFilesAfterEnv: ["./src/test/setup.ts"],

  // The test environment that will be used for testing
  testEnvironment: "jsdom",

  // Options that will be passed to the testEnvironment
  testEnvironmentOptions: {
    customExportConditions: [""],
  },

  // A map from regular expressions to paths to transformers
  transform: {
    // Alteração aqui: use tsconfig.app.json para transpilar arquivos TS/TSX
    "^.+\\.tsx?$": ["ts-jest", { tsconfig: "tsconfig.app.json" }],
  },

  transformIgnorePatterns: [
    "[/\\\\]node_modules[/\\\\].+\\.(js|jsx|mjs|cjs|ts|tsx)$",
    "^.+\\.module\\.(css|sass|scss)$",
  ],

  moduleNameMapper: {
    // Handle module aliases (this will be automatically configured for you soon)
    // Maps '@/' path alias to the '<rootDir>/src/' directory
    "^@/(.*)$": "<rootDir>/src/$1",

    // You might need mappings for CSS/SCSS/image files if you import them
    // Example: '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // Example: '\\.(jpg|jpeg|png|gif|webp|svg)$': '<rootDir>/__mocks__/fileMock.js'
  },
};

export default config;
