#!/usr/bin/env node
/**
 * TRTT Control Assets & Version Guard Validator
 * Marker: TRTT MAC-787950 LOCKED
 * Production Version: V106
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const rootDir = path.resolve(__dirname, '..');
const REQUIRED_VERSION = '106';

console.log('🔍 [TRTT Validation] Starting syntax and version audit...');

// 1. Validate JS syntax with node --check
const jsFiles = [
  'trtt-loader.js',
  'trtt-control/trtt-app-106.js',
  'trtt-control/trtt-app.js',
  'trtt-control/trtt-loader.js',
  'api/answer.js',
  'trtt-all-in-one.js'
];

for (const relPath of jsFiles) {
  const fullPath = path.join(rootDir, relPath);
  if (fs.existsSync(fullPath)) {
    try {
      execSync(`node --check "${fullPath}"`, { stdio: 'pipe' });
      console.log(`  ✓ JS Syntax OK: ${relPath}`);
    } catch (err) {
      console.error(`  ❌ JS Syntax Error in ${relPath}:`, err.stderr ? err.stderr.toString() : err.message);
      process.exit(1);
    }
  }
}

// 2. Validate CSS brace matching
const cssFiles = [
  'trtt-control/trtt-app-106.css',
  'trtt-control/trtt-app.css'
];

for (const relPath of cssFiles) {
  const fullPath = path.join(rootDir, relPath);
  if (fs.existsSync(fullPath)) {
    const content = fs.readFileSync(fullPath, 'utf8');
    let depth = 0;
    for (let i = 0; i < content.length; i++) {
      if (content[i] === '{') depth++;
      else if (content[i] === '}') {
        depth--;
        if (depth < 0) {
          console.error(`  ❌ CSS Error in ${relPath}: Unmatched closing brace at char ${i}`);
          process.exit(1);
        }
      }
    }
    if (depth !== 0) {
      console.error(`  ❌ CSS Error in ${relPath}: Unclosed brace (unbalanced depth: ${depth})`);
      process.exit(1);
    }
    console.log(`  ✓ CSS Braces Balanced: ${relPath}`);
  }
}

// 3. Version Lock Guard: Verify production loader is locked to V106
const loaderPath = path.join(rootDir, 'trtt-loader.js');
if (fs.existsSync(loaderPath)) {
  const loaderContent = fs.readFileSync(loaderPath, 'utf8');
  const versionMatch = loaderContent.match(/var version = "([^"]+)";/);
  const baseMatch = loaderContent.match(/var base = "https:\/\/cdn\.jsdelivr\.net\/gh\/[^"]+@([0-9a-f]{40})\//);
  if (!versionMatch || !versionMatch[1].startsWith(REQUIRED_VERSION + "-")) {
    console.error(`  ❌ Version Guard Violation: trtt-loader.js must use a version token beginning with ${REQUIRED_VERSION}-`);
    process.exit(1);
  }
  if (!baseMatch) {
    console.error('  ❌ Asset Guard Violation: control assets must load from an immutable 40-character commit pin.');
    process.exit(1);
  }
  if (!loaderContent.includes('"trtt-control/trtt-app-106.css?v=" + version') ||
      !loaderContent.includes('"trtt-control/trtt-app-106.js?v=" + version')) {
    console.error('  ❌ Asset Guard Violation: CSS and JS must use the same version variable.');
    process.exit(1);
  }
  const compatibilityLoader = fs.readFileSync(path.join(rootDir, 'trtt-control/trtt-loader.js'), 'utf8');
  if (compatibilityLoader !== loaderContent) {
    console.error('  ❌ Loader Parity Violation: both Blogger loader entry points must be identical.');
    process.exit(1);
  }
  console.log(`  ✓ Version Guard: both loaders locked to V${versionMatch[1]} at commit ${baseMatch[1]}`);
}


/* 4. Keep compatibility copies and affiliate service UI aligned with the canonical catalog. */
const app106Content = fs.readFileSync(path.join(rootDir, 'trtt-control/trtt-app-106.js'), 'utf8');
const appCompatContent = fs.readFileSync(path.join(rootDir, 'trtt-control/trtt-app.js'), 'utf8');
if (app106Content !== appCompatContent) {
  console.error('  ❌ V106 Compatibility Error: trtt-app.js must mirror trtt-app-106.js byte-for-byte.');
  process.exit(1);
}
const catalog = JSON.parse(fs.readFileSync(path.join(rootDir, 'affiliate-services.json'), 'utf8'));
const servicesStart = app106Content.indexOf('var SERVICES_21 = [');
const servicesEnd = app106Content.indexOf('\n  ];', servicesStart);
if (servicesStart < 0 || servicesEnd < 0) {
  console.error('  ❌ Affiliate Catalog Error: SERVICES_21 declaration is missing.');
  process.exit(1);
}
const servicesBlock = app106Content.slice(servicesStart, servicesEnd);
const appUrls = [...servicesBlock.matchAll(/url:\s*"([^"]+)"/g)].map(match => match[1]);
if (appUrls.length !== catalog.services.length ||
    catalog.services.some(service => !appUrls.includes(service.url))) {
  console.error('  ❌ Affiliate Catalog Error: V106 service URLs must match affiliate-services.json exactly.');
  process.exit(1);
}
console.log(`  ✓ Affiliate Catalog: ${appUrls.length} approved services match the canonical catalog.`);

console.log('✅ [TRTT Validation] All syntax, CSS, and version guard checks passed successfully!');
