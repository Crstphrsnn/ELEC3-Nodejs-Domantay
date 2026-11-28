// Full name: Cristopherson T. Domantay
// Section: IV-BSIT-C
const fs = require("node:fs");
const path = require("node:path");

const filesFolder = path.join(__dirname, "files");
const [command, fileName, ...contentParts] = process.argv.slice(2);
const content = contentParts.join(" ");

if (!fs.existsSync(filesFolder)) {
  fs.mkdirSync(filesFolder);
}

function getFilePath(name) {
  return path.join(filesFolder, name);
}

function createFile(name, text) {
  fs.writeFileSync(getFilePath(name), text);
  console.log(`Created ${name}.`);
}

function readFile(name) {
  const filePath = getFilePath(name);

  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${name}`);
    return;
  }

  console.log(fs.readFileSync(filePath, "utf8"));
}

function updateFile(name, text) {
  const filePath = getFilePath(name);

  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${name}`);
    return;
  }

  fs.appendFileSync(filePath, `\n${text}`);
  console.log(`Updated ${name}.`);
}

function deleteFile(name) {
  const filePath = getFilePath(name);

  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${name}`);
    return;
  }

  fs.unlinkSync(filePath);
  console.log(`Deleted ${name}.`);
}

function listFiles() {
  const names = fs.readdirSync(filesFolder);

  if (names.length === 0) {
    console.log("No files found.");
    return;
  }

  for (const name of names) {
    const filePath = getFilePath(name);

    console.log(`Full path: ${filePath}`);
    console.log(`File name: ${path.basename(filePath)}`);
    console.log(`Extension: ${path.extname(filePath)}`);
    console.log(`Contents: ${fs.readFileSync(filePath, "utf8")}`);
    console.log("--------------------");
  }
}

if (command === "create") {
  createFile(fileName, content);
} else if (command === "read") {
  readFile(fileName);
} else if (command === "update") {
  updateFile(fileName, content);
} else if (command === "delete") {
  deleteFile(fileName);
} else if (command === "list") {
  listFiles();
} else {
  console.log("Commands: create, read, update, delete, list");
}