function logCurrentPath() {
  console.log({
    File: __filename,
    Dir: __dirname
  });
}

logCurrentPath();
//------------------------------------
//"2"
function getFileName(filePath) {
  return filePath.split('/').pop();
}
getFileName("/user/files/report.pdf")
console.log(getFileName("/user/files/report.pdf"));
//------------------------------------
//"3"
function buildPath(obj) {
  return obj.dir + "/" + obj.name + obj.ext;
}

console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
//------------------------------------
//"4"
function getFileExtension(filePath) {
  return "." + filePath.split('.').pop();
}

console.log(getFileExtension("/docs/readme.md"));
//------------------------------------
//"5"
function parsePath(filePath) {
    const fileName = filePath.split('/').pop();  
    const parts = fileName.split('.');           
    
    return {
        Name: parts[0],
        Ext: "." + parts[1]
    };
}

console.log(parsePath("/home/app/main.js"));
//------------------------------------
//"6"

function isAbsolutePath(filePath) {
    return filePath.startsWith("/");
}

console.log(isAbsolutePath("/home/user/file.txt"));
//------------------------------------
//"7"
const path = require("path");

function joinSegments(...segments) {
    return path.join(...segments);
}

console.log(joinSegments("src", "components", "App.js"));
//------------------------------------
//"8"
function resolveRelativePath(relativePath) {
  return path.resolve(relativePath);
}

console.log(resolveRelativePath("./index.js"));

//------------------------------------
//"9"
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}

console.log(joinTwoPaths("/folder1", "folder2/file.txt"));
//------------------------------------
//"10"
const fs = require("fs");

function deleteFileAsync(filePath) {
  fs.unlink(filePath, (err) => {
    if (err) {
      console.log("Error deleting file:", err.message);
    } else {
      const fileName = filePath.split("/").pop();
      console.log(`The ${fileName} is deleted.`);
    }
  });
}

deleteFileAsync("/path/to/file.txt");
//------------------------------------
//"11"

function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath);
    console.log("Success");
  } catch (err) {
    console.log("Error:", err.message);
  }
}

createFolderSync("./newFolder");
//------------------------------------
//"12"
const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("start", () => {
  console.log("Welcome event triggered!");
});

emitter.emit("start");
//------------------------------------
//"13"

emitter.on("login", (username) => {
  console.log(`User logged in: ${username}`);
});

emitter.emit("login", "Ahmed");
//------------------------------------
//"14"

function readFileSyncAndLog(filePath) {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    console.log(`the file content => "${data}"`);
  } catch (err) {
    console.log("error:", err.message);
  }
}

readFileSyncAndLog("./notes.txt");
//------------------------------------
//"15"
function writeAsync(path, content) {
  fs.writeFile(path, content, (err) => {
    if (err) {
      console.log("Error writing file:", err.message);
    } else {
      console.log("File written successfully!");
    }
  });
}

writeAsync("./async.txt", "Async save");

//------------------------------------
//"16"

function dirExists(path) {
  return fs.existsSync(path);
}

console.log(dirExists("./notes.txt"));
//------------------------------------
//"17"
const os = require("os");

function getSystemInfo() {
  return {
    Platform: os.platform(),
    Arch: os.arch()
  };
}

console.log(getSystemInfo());
//------------------------------------


