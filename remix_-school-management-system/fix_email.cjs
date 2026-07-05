const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf-8');

// Fix the corrupted if statement from my sed
content = content.replace(/\/\/      alert\('Fadlan geli Gmail\/Email sax ah!'\);\n      return;\n    \}/g, '');
content = content.replace(/\/\/      alert\('Fadlan geli Gmail\/Email sax ah waalidka!'\);\n      return;\n    \}/g, '');

// If the sed didn't replace both, let's properly replace the original ones if they exist
content = content.replace(/if \(!cleanEmail\.includes\('@'\) \|\| !cleanEmail\.includes\('\.'\)\) \{\s*alert\('Fadlan geli Gmail\/Email sax ah!'\);\s*return;\s*\}/g, '');
content = content.replace(/if \(!cleanEmail\.includes\('@'\) \|\| !cleanEmail\.includes\('\.'\)\) \{\s*alert\('Fadlan geli Gmail\/Email sax ah waalidka!'\);\s*return;\s*\}/g, '');

// Also change the form labels and placeholders
content = content.replace(/GMAIL-KA LOGIN-KA \(TEACHER GMAIL\) \*/g, 'EMAIL / NUMBER / USERNAME (LOGIN) *');
content = content.replace(/type="email"(\s+)required(\s+)placeholder="macallin@gmail.com"/g, 'type="text"$1required$2placeholder="Tusaale: macallin123 ama +25261..."');

content = content.replace(/GMAIL-KA WAALIDKA \(PARENT GMAIL\) \*/g, 'EMAIL / NUMBER / USERNAME WAALIDKA *');
content = content.replace(/type="email"(\s+)required(\s+)placeholder="waalidka@gmail.com"/g, 'type="text"$1required$2placeholder="Tusaale: waalid123 ama +25261..."');

// Also update the general alerts
content = content.replace(/Fadlan buuxi dhammaan xogta muhiimka ah \(Magaca, Gmail-ka, iyo Password-ka\)!/g, 'Fadlan buuxi dhammaan xogta muhiimka ah (Magaca, Email/Number, iyo Password-ka)!');
content = content.replace(/Fadlan buuxi dhammaan xogta muhiimka ah \(Magaca Waalidka, Gmail-ka, iyo Password-ka\)!/g, 'Fadlan buuxi dhammaan xogta muhiimka ah (Magaca Waalidka, Email/Number, iyo Password-ka)!');

fs.writeFileSync('src/components/AdminDashboard.tsx', content);
