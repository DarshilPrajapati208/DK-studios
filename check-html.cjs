const fs = require('fs');
const html = fs.readFileSync('debug.html', 'utf8');

const isIntroVisible = !html.includes('style="opacity: 0"'); // Simplified check
const rootHTML = html.substring(html.indexOf('<div id="root">'), html.indexOf('<div id="root">') + 2000);
console.log(rootHTML);
