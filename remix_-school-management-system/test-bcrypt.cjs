const bcrypt = require('bcrypt');
async function test() {
  const hash = '$2b$10$IsJNNOq3f4WqadlqOt4wlOgy82NCRqIAi90ATr5QDYw7VK54z2FEu'; // '123'
  const match = await bcrypt.compare('123', hash);
  console.log("Match:", match);
}
test();
