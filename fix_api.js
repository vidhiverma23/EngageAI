const fs = require('fs');
const path = 'client/src/services/api.js';
let content = fs.readFileSync(path, 'utf8');
content = content.replace("const API_BASE = 'http://localhost:5001/api';", "const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';");
fs.writeFileSync(path, content);
