const { initializeApp } = require('firebase-admin/app');
const { getFirestore } = require('firebase-admin/firestore');
const firebaseConfig = require('./firebase-applet-config.json');

const app = initializeApp({
  projectId: firebaseConfig.projectId,
});
const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

async function run() {
  try {
    const collections = await db.listCollections();
    console.log('Collections:', collections.map(c => c.id));
  } catch (err) {
    console.error('Error:', err);
  } finally {
    process.exit();
  }
}
run();
