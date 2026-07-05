const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf-8');
content = content.replace(
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso', debug: { hash: userRecord?.password } });",
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });"
);
content = content.replace(
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso', debug: { reason: 'pass_mismatch', hash: userRecord.password } });",
  "return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });"
);
fs.writeFileSync('server.ts', content);
