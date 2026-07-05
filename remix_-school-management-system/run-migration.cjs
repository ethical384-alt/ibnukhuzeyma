const { Pool } = require('pg');
const fs = require('fs');

const pool = new Pool({
  connectionString: 'postgresql://postgres:muscab123456dd@db.byxbyfkglevljiraacoc.supabase.co:5432/postgres',
  ssl: { rejectUnauthorized: false }
});

async function run() {
  try {
    const sql = fs.readFileSync('drizzle/0000_rare_the_order.sql', 'utf8');
    // Supabase needs standard execution, we might need to split by "--> statement-breakpoint"
    const statements = sql.split('--> statement-breakpoint');
    for (const stmt of statements) {
      if (stmt.trim()) {
        console.log('Running:', stmt.trim().substring(0, 50) + '...');
        await pool.query(stmt);
      }
    }
    
    // Create initial admin user
    const adminCheck = await pool.query(`SELECT * FROM users WHERE role = 'Admin'`);
    if (adminCheck.rows.length === 0) {
      console.log('Creating initial admin user...');
      await pool.query(`
        INSERT INTO users (id, username, password, role, name, status) 
        VALUES ('1', 'admin', 'admin123', 'Admin', 'System Admin', 'Active')
      `);
      console.log('Admin user created successfully. (username: admin, password: admin123)');
    }
    
    console.log('Migration completed successfully!');
  } catch (err) {
    console.error('Error:', err);
  } finally {
    pool.end();
  }
}
run();
