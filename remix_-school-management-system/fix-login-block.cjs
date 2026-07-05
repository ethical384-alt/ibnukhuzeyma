const fs = require('fs');
let lines = fs.readFileSync('server.ts', 'utf-8').split('\n');

const startIndex = lines.findIndex(l => l.includes("app.post('/api/auth/login'"));
const firebaseIndex = lines.findIndex(l => l.includes("app.post('/api/auth/firebase-sync'"));

const loginBlock = `  app.post('/api/auth/login', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }
    try {
      const cleanUsername = username.trim().toLowerCase();
      const foundUsers = await db.select().from(users).where(eq(sql\`LOWER(\${users.username})\`, cleanUsername)).limit(1);
      
      if (foundUsers.length === 0) {
        return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });
      }
      
      const userRecord = foundUsers[0];
      if (userRecord.password === 'google-auth-no-local-pass') {
        return res.status(401).json({ error: 'Fadlan ku gal Google akoonkaaga.' });
      }
      
      console.log('Login attempt:', username, 'provided_password:', password, 'db_hash:', userRecord.password);
      const isValidPassword = await bcrypt.compare(password, userRecord.password);
      console.log('isValid:', isValidPassword);
      if (!isValidPassword) {
        return res.status(401).json({ error: 'Waa qalad waxaa galisay isku day inaa mar kale galiso' });
      }
      
      if (userRecord.status === 'Cancelled') {
        return res.status(401).json({ error: 'Akoon-kaaga waa ka joojiyay adeega maamulka!' });
      }
      
      const token = createSessionToken({
        id: userRecord.id,
        username: userRecord.username,
        role: userRecord.role,
        name: userRecord.name,
        email: userRecord.email
      });
      res.json({
        user: {
          id: userRecord.id,
          username: userRecord.username,
          role: userRecord.role,
          name: userRecord.name,
          email: userRecord.email,
          status: userRecord.status
        },
        token
      });
    } catch (err) {
      console.error('Login error:', err);
      res.status(500).json({ error: 'System internal error occurred during login verification' });
    }
  });`;

const newLines = [
  ...lines.slice(0, startIndex),
  loginBlock,
  ...lines.slice(firebaseIndex - 1) // keep comment
];

fs.writeFileSync('server.ts', newLines.join('\n'));
