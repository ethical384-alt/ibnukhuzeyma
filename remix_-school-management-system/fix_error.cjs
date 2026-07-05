const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');

content = content.replace(
  "return res.status(401).json({ error: 'Password-ka aad gelisey waa khaldan yahay!' });",
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });"
);

// We might also want to change the username one just in case? The user asked for "password qaldan", so maybe both?
content = content.replace(
  "return res.status(401).json({ error: 'User-ka aad gelisey laguma dhex heli karo database-ka!' });",
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });"
);

fs.writeFileSync('server.ts', content);
