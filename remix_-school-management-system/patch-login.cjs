const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(
  "const isValidPassword = await bcrypt.compare(password, userRecord.password);",
  "console.log('Login attempt:', username, 'provided_password:', password, 'db_hash:', userRecord.password);\n      const isValidPassword = await bcrypt.compare(password, userRecord.password);\n      console.log('isValid:', isValidPassword);"
);

fs.writeFileSync('server.ts', content);
