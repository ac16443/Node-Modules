const express = require("express");
const path= require("node:path");
let random = require("./randomNumber");


const app = express(); 
const staticFolder = path.join(__dirname, "static");
let replicaFolder = path.join(staticFolder, "apple_html_css_replica");

app.use(express.json());
let students = {
1:{name:"Amele", course:"JavaScript"},
2:{name:"Frie", course:"NodeJS"},
3:{name:"Endenia", course:"React"}
}
app.get('/', (req, res)=>{
 res.sendFile(path.join(replicaFolder, "about.html"));
}); 

app.get('/message', (req, res)=>{
 res.type('text/plain').send("Request received & processed");
});

app.get('/random', (req, res)=>{
 res.type('text/plain').send(String(random()));
});

// app.post('/students', (req, res)=>{
// const { name, course } = req.body;
// if(!name || !course){
// return res.status(400).send("<h1>Name & course are required</h1>")
// } 
//  let newStudent = Object.keys(students).length +1;
// students[newStudent] = {name, course};
// res.status(201).send(`<h1>Add ${name}</h1><p>Course:${course} (ID: $${newId})</p>`)

// })
app.get('/students', (req, res)=>{ 
 const entries = Object.entries(students);
if(entries.length === 0){
return res.status(404).send('<h1>No students found</h1>');
}
const studentList = entries.map(([id, student])=>`<li><strong>ID ${id}</strong>${student.name} - <em>${student.course}</em></li>`).join('');
res.status(200).send(`<h1>All Students (${entries.length})</h1>
    <ul>${studentList}</ul>`)
})

app.get('/student/:id', (req, res)=>{ 
const student = students[req.params.id]
if(!student){
return res.status(404).send('<h1>Student Not found</h1>')
}
res.status(200).send(`<h1>Welcome back,${student.name}</h1>
  <p>Your current course: ${student.course}</p>`)
})

app.use('/static', express.static(staticFolder));
app.use(express.static(replicaFolder));

app.use((req, res)=>{
res.status(404).type("text/plain").send("note found")
}) 








let port = 4200;
app.listen(port, ()=>{
console.log(`Server is up and running on http://localhost:${port}.`);
})

//36 character id(Universally Unique Identifier ) use from node:crypto
//console.log(randomUUID())
//console.log(randomInt(10))