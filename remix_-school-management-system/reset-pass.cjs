const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });

async function reset() {
  const hash = await bcrypt.hash('123', 10);
  await pool.query("UPDATE users SET password = $1 WHERE username = 'macalincade43@gmail.com'", [hash]);
  console.log("Reset macalincade43 password to 123");
  
  const hash2 = await bcrypt.hash('0120', 10);
  await pool.query("UPDATE users SET password = $1 WHERE username = '614520120'", [hash2]);
  console.log("Reset Admin password to 0120");

  const hash3 = await bcrypt.hash('123', 10);
  await pool.query("UPDATE users SET password = $1 WHERE username = 'bashiir'", [hash3]);
  console.log("Reset bashiir password to 123");

  pool.end();
}
reset();
