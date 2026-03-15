#!/usr/bin/env node

const { version } = require('./package.json');

const args = process.argv.slice(2);

if (args.includes('--version') || args.includes('-v')) {
  console.log(version);
  process.exit(0);
}

if (args.includes('--help') || args.includes('-h') || args.length === 0) {
  console.log(`programacion-practica-seo v${version}`);
  console.log('');
  console.log('Usage: seo-cli [options]');
  console.log('');
  console.log('Options:');
  console.log('  -v, --version  Show version number');
  console.log('  -h, --help     Show help');
  process.exit(0);
}

console.log(`programacion-practica-seo v${version}`);
