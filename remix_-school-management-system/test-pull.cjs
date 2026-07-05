const { Pool } = require('pg');
const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-eu-west-1.pooler.supabase.com:6543/postgres`;
const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });

async function pull() {
  const res = await pool.query(`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'students'`);
  console.log("students table:", res.rows);
  const res2 = await pool.query(`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'calendar_events'`);
  console.log("calendar_events table:", res2.rows);
  pool.end();
}
pull();
