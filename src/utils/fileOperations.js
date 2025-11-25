const fs = require('fs').promises;
const { DATA_FILE } = require('../config/constants.js');

async function readBooks() {
    const data = await fs.readFile(DATA_FILE, 'utf-8');
    return JSON.parse(data);
}

async function writeBooks(books) {
    await fs.writeFile(DATA_FILE, JSON.stringify(books, null, 2));
}

module.exports = { readBooks, writeBooks };
