const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');
content = content.replace(
  "console.error('Failed sending message:', err);",
  "console.error('Failed sending message:', err);\n      require('fs').appendFileSync('msg-err.log', err.stack + '\\n');"
);
fs.writeFileSync('server.ts', content);
