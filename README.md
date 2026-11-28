# ELEC3-Nodejs-Domantay

Full name and section: Cristopherson T. Domantay IV-BSIT-C

Course: ELEC 3 Node.js

## Set 1 Activities

### N1 Project Setup and Package Management

[Open N1 folder](set1/n1-setup)

N1 demonstrates Node.js project setup, `package.json`, npm dependencies, development dependencies, and npm scripts.

#### How to run

```powershell
cd set1/n1-setup
npm.cmd install
npm.cmd start
```

`npm.cmd install` recreates the packages listed in `package.json`. `npm.cmd start` runs `index.js`.

#### Evidence

![N1 version check](set1/n1-setup/screenshots/versions.png)

![N1 package json](set1/n1-setup/screenshots/package.png)

![N1 npm start output](set1/n1-setup/screenshots/output.png)

### N2 Modular Calculator

[Open N2 folder](set1/n2-calculator)

N2 is a calculator that uses custom CommonJS modules. `operations.js` performs calculations, `formatter.js` prepares the output, and `index.js` reads command-line arguments.

#### How to run

Run these commands from the repository root:

```powershell
node set1/n2-calculator/index.js add 12 8
node set1/n2-calculator/index.js subtract 12 8
node set1/n2-calculator/index.js multiply 12 8
node set1/n2-calculator/index.js divide 12 8
node set1/n2-calculator/index.js average 12 8
```

#### Error tests

```powershell
node set1/n2-calculator/index.js divide 12 0
node set1/n2-calculator/index.js power 12 8
```

The first command shows a division-by-zero error. The second command shows an unknown-operation error.

#### Evidence

![N2 calculator operations and errors](set1/n2-calculator/screenshots/calc.png)

### N3 File Manager with fs and path

[Open N3 folder](set1/n3-file-manager)

N3 uses Node.js `fs` and `path` modules to create, read, update, delete, and list text files in the `files` folder.

#### How to run

Run these commands from the repository root:

```powershell
node set1/n3-file-manager/index.js create notes.txt "Hello"
node set1/n3-file-manager/index.js read notes.txt
node set1/n3-file-manager/index.js update notes.txt "More notes"
node set1/n3-file-manager/index.js list
node set1/n3-file-manager/index.js delete notes.txt
```

#### Error tests

```powershell
node set1/n3-file-manager/index.js read missing.txt
node set1/n3-file-manager/index.js delete missing.txt
```

Both commands should display a clear file-not-found message.

#### Evidence

![N3 file operations](set1/n3-file-manager/screenshots/n3-1.png)

![N3 missing file errors](set1/n3-file-manager/screenshots/n3-2.png)