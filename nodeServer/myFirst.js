//Q.1-A
console.log("My first module");

//Q.1-B =>Use command to run the code in the bush node myFirst.js ==> node myFirst.js 

//Q.1-C -F
let myMultiplier = (num)=>{
return num * 2;
}
let result = myMultiplier(4);
console.log(result);
module.exports = myMultiplier;