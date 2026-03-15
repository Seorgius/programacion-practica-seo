const { execFileSync } = require('child_process');
const { version } = require('./package.json');

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`  PASS: ${name}`);
    passed++;
  } catch (e) {
    console.log(`  FAIL: ${name} - ${e.message}`);
    failed++;
  }
}

function run(args) {
  return execFileSync('node', ['index.js', ...args], { encoding: 'utf-8' }).trim();
}

console.log('Running tests...\n');

test('--version prints version number', () => {
  const output = run(['--version']);
  if (output !== version) throw new Error(`Expected "${version}", got "${output}"`);
});

test('-v prints version number', () => {
  const output = run(['-v']);
  if (output !== version) throw new Error(`Expected "${version}", got "${output}"`);
});

test('--help shows usage info', () => {
  const output = run(['--help']);
  if (!output.includes('Usage:')) throw new Error('Missing usage info');
  if (!output.includes('--version')) throw new Error('Missing --version in help');
});

test('no args shows help', () => {
  const output = run([]);
  if (!output.includes('Usage:')) throw new Error('Missing usage info');
});

console.log(`\nResults: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
