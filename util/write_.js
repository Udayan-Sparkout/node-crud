const fs = require('fs');
const path = require('path');
module.exports = (data) => {
    try {
        const filePath = path.join(__dirname, '../data/sample.json');
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (error) {
        console.error('Error writing file:', error);
    }
};