const { Pool } = require('pg');
const pool = new Pool({
  connectionString: 'postgresql://postgres:muscab123456dd@db.byxbyfkglevljiraacoc.supabase.co:5432/postgres',
  ssl: { rejectUnauthorized: false }
});

async function run() {
  try {
    const students = await pool.query(`SELECT COUNT(*) FROM students`);
    const users = await pool.query(`SELECT COUNT(*) FROM users`);
    const teachers = await pool.query(`SELECT COUNT(*) FROM teachers`);
    console.log('Students:', students.rows[0].count);
    console.log('Users:', users.rows[0].count);
    console.log('Teachers:', teachers.rows[0].count);
  } catch (err) {
    console.error('Error:', err);
  } finally {
    pool.end();
  }
}
run();
