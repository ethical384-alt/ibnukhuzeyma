const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });

async function run() {
  try {
    const res = await pool.query('SELECT id, password FROM users');
    for (const row of res.rows) {
      if (row.password === 'google-auth-no-local-pass') continue;
      // check if already hashed
      if (!row.password.startsWith('$2b$')) {
        const hashed = await bcrypt.hash(row.password, 10);
        await pool.query('UPDATE users SET password = $1 WHERE id = $2', [hashed, row.id]);
        console.log(`Updated user ${row.id}`);
      }
    }
    console.log("All passwords hashed.");
  } catch (err) {
    console.log("ERROR:", err.message);
  } finally {
    pool.end();
  }
}
run();
