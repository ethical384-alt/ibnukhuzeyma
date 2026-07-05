const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');
content = content.replace(
  "const newUser = req.body;",
  "const newUser = req.body;\n      console.log('Incoming /api/users body:', req.body);"
);
fs.writeFileSync('server.ts', content);
