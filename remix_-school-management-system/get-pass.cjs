const { Pool } = require('pg');
const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });

async function getPasswords() {
  try {
    const res = await pool.query('SELECT username, password, role FROM users');
    console.table(res.rows);
  } catch (err) {
    console.error(err);
  } finally {
    pool.end();
  }
}
getPasswords();
