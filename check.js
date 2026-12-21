import fs from 'node:fs';

if (!fs.existsSync('index.html')) {
  console.error('❌ index.html is missing!');
  process.exit(1);
}

const size = fs.statSync('index.html').size;
console.log(`✅ index.html found (${size} bytes)`);
