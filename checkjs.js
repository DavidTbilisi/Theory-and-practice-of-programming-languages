const fs = require('fs');
const html = fs.readFileSync('simulator.html', 'utf8');
const m = html.match(/<script>([\s\S]*?)<\/script>/);
if (!m) { console.log('no script tag'); process.exit(1); }
const js = m[1];
try { new Function(js); console.log('JS OK'); }
catch (e) {
    const lines = js.split('\n');
    console.log('JS ERROR:', e.message);
    const stack = e.stack || '';
    const lineMatch = stack.match(/:(\d+):\d+\)/);
    if (lineMatch) {
        const ln = parseInt(lineMatch[1]) - 3;
        const start = Math.max(0, ln - 4), end = Math.min(lines.length, ln + 4);
        console.log(`\nContext around line ${ln}:`);
        for (let i = start; i < end; i++) console.log(`${String(i + 1).padStart(4)}: ${lines[i]}`);
    }
}
