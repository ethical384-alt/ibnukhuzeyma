const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');
content = content.replace(
  "const newUser = req.body;\n      require('fs').appendFileSync('body.log', JSON.stringify(req.body) + '\\n');\n      if (newUser.password) {",
  "const newUser = req.body;\n      if (!newUser || !newUser.id || !newUser.username) {\n        return res.status(400).json({ error: 'Missing user credentials (id, username)' });\n      }\n      if (newUser.password) {"
);
fs.writeFileSync('server.ts', content);
