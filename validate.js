const fs = require('fs');
const path = require('path');
const studentsDir = path.join(__dirname, 'students');
const files = fs.readdirSync(studentsDir).filter(f => f.endsWith('.json') && f !== 'list.json' && f !== 'template.json');
console.log(`🔍 Validating ${files.length} student files...`);
files.forEach(file => {
    const filePath = path.join(studentsDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Test 1: Check if file is valid JSON
    let data;
    try {
        data = JSON.parse(content);
    } catch (e) {
        console.error(`❌ INVALID JSON FORMAT in: ${file}`);
        process.exit(1);
    }
    
    // Test 2: Check for required fields
    if (!data.name || !Array.isArray(data.links)) {
        console.error(`❌ MISSING REQUIRED FIELDS (name, links) in: ${file}`);
        process.exit(1);
    }
});
// If all files pass validation, generate the automated file index
fs.writeFileSync(path.join(studentsDir,'list.json'), JSON.stringify(files));
console.log('✅ Validation successful! list.json updated.');