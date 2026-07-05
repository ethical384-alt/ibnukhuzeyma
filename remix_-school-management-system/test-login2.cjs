const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });

async function test() {
  const res = await pool.query("SELECT password FROM users WHERE username = 'macalincade43@gmail.com'");
  if (res.rows.length) {
    const hash = res.rows[0].password;
    console.log("Hash:", hash);
    console.log("Match 123:", await bcrypt.compare('123', hash));
    console.log("Match 0120:", await bcrypt.compare('0120', hash));
  }
  pool.end();
}
test();
