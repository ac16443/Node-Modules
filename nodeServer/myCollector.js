const fs = require("node:fs");
let path = require("node:path");
let myFirst = require('./myFirst');
let mySecond = require ('./mySecond');

let multiplyByTwo = myFirst(5);
let multiplyByThree = mySecond(5);
console.log(multiplyByTwo);
console.log(multiplyByThree);

//Q.4-A
let resultText= path.join(__dirname, "result.txt");
const doubledVal = myFirst(14);
let text1 = `The value of 14 when passed through the myMultiplier function is (${doubledVal}).\n`;
fs.writeFileSync(resultText, text1, "utf8");
let tripled = mySecond(14);
let text2=`The value of 14 when passed through the myMultiplier function is (${tripled}).\n`;
fs.appendFileSync(resultText, text2, "utf8")