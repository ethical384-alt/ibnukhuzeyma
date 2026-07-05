const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });",
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso', debug: { p: password, db: userRecord?.password, isV: isValidPassword } });"
);

fs.writeFileSync('server.ts', content);
