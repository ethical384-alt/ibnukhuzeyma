const fs = require('fs');
let content = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf-8');

// The exact string to replace (Teacher):
let str1 = `    //
      alert('Fadlan geli Gmail/Email sax ah!');
      return;
    }`;
content = content.replace(str1, '');

// The exact string to replace (Parent):
let str2 = `    //
      alert('Fadlan geli Gmail/Email sax ah waalidka!');
      return;
    }`;
content = content.replace(str2, '');

fs.writeFileSync('src/components/AdminDashboard.tsx', content);
