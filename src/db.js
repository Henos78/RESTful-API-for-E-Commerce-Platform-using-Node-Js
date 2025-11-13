const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const dataDir = path.join(__dirname, "..", "data");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

// Read JSON file
function readData(fileName) {
  const filePath = path.join(dataDir, `${fileName}.json`);
  if (!fs.existsSync(filePath)) fs.writeFileSync(filePath, "[]", "utf8");
  const data = fs.readFileSync(filePath, "utf8");
  return JSON.parse(data);
}

// Write JSON file
function writeData(fileName, data) {
  const filePath = path.join(dataDir, `${fileName}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
}

// Generate unique ID
function generateId() {
  return crypto.randomUUID();
}

module.exports = { readData, writeData, generateId };
