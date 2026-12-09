const fs = require('fs');
const convert = require('xml-js');
const protobuf = require('protobufjs');

const root = protobuf.loadSync('employee.proto');
const EmployeeList = root.lookupType('Employees');

const employees = [];

employees.push({
  id: 1,
  name: 'Sara',
  salary: 90000
});

employees.push({
  id: 2,
  name: 'Kamal',
  salary: 22000
});

employees.push({
  id: 3,
  name: 'Imane',
  salary: 23000
});

let jsonObject = {
  employee: employees
};

console.time('JSON encode');

let jsonData = JSON.stringify(jsonObject);

console.timeEnd('JSON encode');

// Decodage JSON
console.time('JSON decode');

let jsonDecoded = JSON.parse(jsonData);

console.timeEnd('JSON decode');

console.log("Donnees JSON :");
console.log(jsonData);

const options = {
  compact: true,
  ignoreComment: true,
  spaces: 0
};

console.time('XML encode');

let xmlData = "<root>\n" + convert.json2xml(jsonObject, options) + "\n</root>";

console.timeEnd('XML encode');

console.time('XML decode');

let xmlJson = convert.xml2json(xmlData, { compact: true });
let xmlDecoded = JSON.parse(xmlJson);

console.timeEnd('XML decode');

console.log("Donnees XML :");
console.log(xmlData);

let errMsg = EmployeeList.verify(jsonObject);

if (errMsg) {
  throw Error(errMsg);
}

console.time('Protobuf encode');

let message = EmployeeList.create(jsonObject);
let buffer = EmployeeList.encode(message).finish();

console.timeEnd('Protobuf encode');

console.time('Protobuf decode');

let decodedMessage = EmployeeList.decode(buffer);
let protoDecoded = EmployeeList.toObject(decodedMessage);

console.timeEnd('Protobuf decode');

console.log("Donnees Protobuf :");
console.log(buffer);


fs.writeFileSync('data.json', jsonData);
fs.writeFileSync('data.xml', xmlData);
fs.writeFileSync('data.proto', buffer);

console.log("Les trois fichiers ont ete crees avec succes ");

const jsonFileSize = fs.statSync('data.json').size;
const xmlFileSize = fs.statSync('data.xml').size;
const protoFileSize = fs.statSync('data.proto').size;

console.log("\nTAILLE DES FICHIERS");

console.log(`Taille de data.json : ${jsonFileSize} octets`);
console.log(`Taille de data.xml : ${xmlFileSize} octets`);
console.log(`Taille de data.proto : ${protoFileSize} octets`);
