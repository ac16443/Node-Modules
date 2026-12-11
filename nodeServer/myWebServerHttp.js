//Q.6-A-D
const random = require("./randomNumber");
let crypto = require("node:crypto");
let http = require("node:http");
const server = http.createServer(function(req, res){
 res.setHeader("content-Type", "text/plain; charset=utf-8 ");
//Q.7
let val = random();
//console.log("Random", Val);
let cryptoVal = crypto.randomInt(20);
//console.log("Random Integer", cryptoVal);
let uuid = crypto.randomUUID();
console.log("Universally Unique ID", uuid);
//res.end(String(val));
//res.end(String(cryptoVal));
res.end(String(uuid));


 //res.end("Request received and processed")
});
let port = 1234;
server.listen(port,()=>{ 
console.log(`Server  running at http://localhost:${port}.`);
});

