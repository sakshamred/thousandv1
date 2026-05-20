const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

// Explicitly set project root to the mobile package
config.projectRoot = projectRoot;

// Watch the monorepo root for file changes
config.watchFolders = [monorepoRoot];

// Resolve modules from both local and monorepo node_modules (including .bun)
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

module.exports = config;
