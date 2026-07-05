const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgresql://postgres:muscab123456dd@aws-0-eu-central-1.pooler.supabase.com:6543/postgres',
  ssl: { rejectUnauthorized: false }
});

pool.query('SELECT 1').then(() => console.log('success')).catch(console.error).finally(() => pool.end());
