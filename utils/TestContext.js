import fs from "fs";
import path from "path";

const FILE = path.resolve("playwright/.auth/testData.json");

function readData() {
  return fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf-8")) : {};
}

function writeData(data) {
  fs.mkdirSync(path.dirname(FILE), { recursive: true });
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

export class TestContext {
  get programName() {
    return readData().programName;
  }
  set programName(value) {
    writeData({ ...readData(), programName: value });
  }

  get batchName() {
    return readData().batchName;
  }
  set batchName(value) {
    writeData({ ...readData(), batchName: value });
  }
}
