const fs = require('node:fs');
for (const file of ['angular.json','src/main.ts','vercel.json']) { if (!fs.existsSync(file)) { console.error('Missing '+file+'; use the Angular project root.'); process.exit(1); } }
