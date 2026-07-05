const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf-8');

// The placeholders might still have spaces that prevent them from displaying nicely.
content = content.replace(/Tusaale: macallin123 ama \+25261.../g, 'Tusaale: macallin123 ama +25261...');
fs.writeFileSync('src/components/AdminDashboard.tsx', content);
