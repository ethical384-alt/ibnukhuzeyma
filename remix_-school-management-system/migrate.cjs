const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const { Pool } = require('pg');
const firebaseConfig = require('./firebase-applet-config.json');

// Initialize Firebase
const app = initializeApp({ projectId: firebaseConfig.projectId });
const firestore = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Initialize PostgreSQL
const pool = new Pool({
  connectionString: 'postgresql://postgres:muscab123456dd@db.byxbyfkglevljiraacoc.supabase.co:5432/postgres',
  ssl: { rejectUnauthorized: false }
});

const collections = [ 'students', 'teachers', 'attendance', 'grades', 'announcements', 'virtual_classes', 'qna_hub', 'schedules', 'direct_messages', 'fee_invoices', 'document_materials', 'system_logs', 'users' ];

async function migrate() {
  for (const collectionName of collections) {
    console.log(`Migrating ${collectionName}...`);
    const snapshot = await firestore.collection(collectionName).get();
    
    for (const doc of snapshot.docs) {
      const data = doc.data();
      // Simple mapping: 
      // Firestore field names: 'id', 'name', 'attendance_rate' (if snake_case, need to map to camelCase for Drizzle if needed, but SQL columns are snake_case!)
      
      // Let's use direct SQL for simplicity, table names in schema.ts are snake_case already.
      // E.g. Table 'students' has columns 'id', 'name', 'attendance_rate', etc.
      
      const columns = Object.keys(data).join(', ');
      const values = Object.values(data).map(v => typeof v === 'string' ? `'${v.replace(/'/g, "''")}'` : v);
      
      const query = `INSERT INTO "${collectionName}" (${columns}) VALUES (${values.join(', ')}) ON CONFLICT (id) DO NOTHING`;
      
      try {
        await pool.query(query);
      } catch (err) {
        console.error(`Error inserting into ${collectionName}:`, err.message);
      }
    }
  }
  console.log('Migration complete!');
  pool.end();
}
migrate();
