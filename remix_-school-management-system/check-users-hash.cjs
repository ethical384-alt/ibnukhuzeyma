const { Pool } = require('pg');
const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });

async function run() {
  try {
    const res = await pool.query('SELECT id, username, password, role FROM users');
    console.log("USERS:", res.rows);
  } catch (err) {
    console.log("ERROR:", err.message);
  } finally {
    pool.end();
  }
}
run();
