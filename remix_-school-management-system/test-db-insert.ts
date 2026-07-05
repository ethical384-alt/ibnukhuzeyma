import { db } from './src/db/index.ts';
import { directMessages } from './src/db/schema.ts';
async function run() {
  try {
    await db.insert(directMessages).values({
      id: "testmsg2", studentId: "STU1", sender: "Parent", text: "test", timestamp: "12:00 PM", teacherId: "TCH001"
    });
    console.log("Success");
  } catch (err) {
    console.error("ERROR:", err);
  }
}
run();
