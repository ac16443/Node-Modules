const express = require("express");
const path= require("node:path");
let random = require("./randomNumber");


const app = express(); 
const staticFolder = path.join(__dirname, "static");
let replicaFolder = path.join(staticFolder, "apple_html_css_replica");

let students = {
1:{name:"Amele", course:"JavaScript"},
2:{name:"Frie", course:"NodeJS"},
3:{name:"Endenia", course:"React"}
}
app.use('/static', express.static(staticFolder));
app.use(express.static(replicaFolder));

app.use((req, res)=>{
res.status(404).type("text/plain").send("note found")
}) 
app.get('/message', (req, res)=>{
 res.type('text/plain').send("Request received & processed");
})

app.get('/random', (req, res)=>{
 res.type('text/plain').send(String(random()));
})

app.get('/', (req, res)=>{
 res.sendFile(path.join(replicaFolder, "about.html"));
});
app.get('/students', (req, res)=>{
const { name, course } = req.body; 
  return res.send(req.body);
 
})
app.get('/student/:id', (req, res)=>{ 
const student = students[req.params.id]
if(!student){
return res.status(404).send('<h1>Student Not found</h1>')
}
res.status(200).send(`<h1>Welcome back,${student.name}</h1>
  <p>Your current course: ${student.course}</p>`)
})


let port = 4200;
app.listen(port, ()=>{
console.log(`Server is up and running on http://localhost:${port}.`);
})

//36 character id(Universally Unique Identifier ) use from node:crypto
//console.log(randomUUID())
//console.log(randomInt(10))