const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(
  "import { createServer as createViteServer } from 'vite';",
  "import bcrypt from 'bcrypt';\nimport { createServer as createViteServer } from 'vite';"
);

content = content.replace(
  "if (userRecord.password !== password) {\n        return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });\n      }",
  `if (userRecord.password === 'google-auth-no-local-pass') {
        return res.status(401).json({ error: 'Fadlan ku gal Google akoonkaaga.' });
      }
      
      const isValidPassword = await bcrypt.compare(password, userRecord.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });
      }`
);

content = content.replace(
  "const inserted = await db.insert(users).values(newUser).returning();",
  `if (newUser.password) {
        newUser.password = await bcrypt.hash(newUser.password, 10);
      }
      const inserted = await db.insert(users).values(newUser).returning();`
);

content = content.replace(
  `if (updateFields.password === '********' || updateFields.password === '•' || !updateFields.password) {
        delete updateFields.password;
      }`,
  `if (updateFields.password === '********' || updateFields.password === '•' || !updateFields.password) {
        delete updateFields.password;
      } else {
        updateFields.password = await bcrypt.hash(updateFields.password, 10);
      }`
);

fs.writeFileSync('server.ts', content);
console.log("Updated server.ts successfully");
