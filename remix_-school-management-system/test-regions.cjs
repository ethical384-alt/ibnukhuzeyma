const { Pool } = require('pg');

const regions = [
  'eu-central-1',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
];

async function testRegion(region) {
  const url = `postgresql://postgres.byxbyfkglevljiraacoc:muscab12345tt@aws-0-${region}.pooler.supabase.com:6543/postgres`;
  const pool = new Pool({ connectionString: url, ssl: { rejectUnauthorized: false } });
  try {
    await pool.query('SELECT 1');
    console.log('SUCCESS IN REGION:', region, url);
    process.exit(0);
  } catch (err) {
    // ignore
  } finally {
    pool.end();
  }
}

async function run() {
  for (const region of regions) {
    await testRegion(region);
  }
  console.log('Failed all pooler');
}
run();
