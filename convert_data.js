// Converts the JSON file to a JS global variable file
const fs = require('fs');
const json = fs.readFileSync('d:\\Antigravity\\Esoter\\72_angels_COMPLETE_with_gematria.json', 'utf8');
const data = JSON.parse(json);
const output = '// Auto-generated from 72_angels_COMPLETE_with_gematria.json\n'
    + '// Do not edit directly — edit the JSON source and re-run convert_data.js\n'
    + 'const ANGELS_JSON_DATA = ' + JSON.stringify(data) + ';\n';
fs.writeFileSync('d:\\Antigravity\\Esoter\\angels_data.js', output, 'utf8');
console.log('Written angels_data.js (' + data.angels.length + ' angels, ' + output.length + ' bytes)');
