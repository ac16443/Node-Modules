const http = require("node:http");
let fs =  require("node:fs");
const path = require("node:path");
let random = require("./randomNumber");

const aboutPath = path.join(__dirname, "static", "apple_html_css_replica", "about.html");

const server = http.createServer(function(request, response){
 //const pathname = new Url(request.url, "http://localhost").pathname;
const pathname = new URL(request.url, "http://localhost").pathname;
 if(pathname === "/random"){
response.setHeader("Content-Type", "text/plain; charset-utf-8");
response.end(String(random()));
return;
}

if(pathname !== "/" && pathname !== "/about.html"){
response.writeHead(404, {"Content_type": "text/plain; charset=utf-8"});
response.end("Page not found");
return;
}
fs.readFile(aboutPath, function(error, html) { 
 if(error){
 response.writeHead(500, {"Content_type": "text/plain; charset=utf-8"});
 response.end("Could not read about.html");
return;
}
response.setHeader("Content-Type", "text/html; charset=utf-8");
response.end(html);
})

});

port = 8080;
server.listen(port, ()=>{
 console.log(`Server  running at http://localhost:${port}.`);
})