const fs = require('fs');
const path = require('path');
const file = path.join(__dirname, 'simulator.html');
let html = fs.readFileSync(file, 'utf8');

// Remove the corrupted dead-code section between TREE_EXAMPLES close and drawTree
// It starts with the placeholder comment and ends with '];}' before function drawTree
const start = html.indexOf('\n\n        // placeholder so old reference');
const end = html.indexOf('\n        ];}') + '\n        ];}'.length;

if (start === -1 || end < start) {
    console.log('Pattern not found, checking for _treeExamplesLoaded...');
    // Try alternate anchor
    const alt = html.indexOf('const _treeExamplesLoaded');
    const altEnd = html.indexOf('];}') + '];}'.length;
    if (alt === -1) { console.log('Nothing to fix — may already be clean'); process.exit(0); }
    html = html.slice(0, alt) + html.slice(altEnd);
    console.log('Removed via alternate pattern');
} else {
    html = html.slice(0, start) + html.slice(end);
    console.log('Removed corrupted section (chars', start, '-', end, ')');
}

fs.writeFileSync(file, html);
console.log('Saved.');

// Validate
const m = html.match(/<script>([\s\S]*?)<\/script>/);
try { new Function(m[1]); console.log('JS OK ✅'); }
catch (e) { console.log('JS ERROR:', e.message); }
