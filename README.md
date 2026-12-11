# Node-Modules
Basics of nodejs express
## npm init -y (yes)=> initialize or set up the project wit name, version, description, author ..etc detail in the package.json file.
## npm install <packageName>=> e.g npm install express will allow you 1. Download packages, sub-dependencies,. npm connect to online npm registry download express or other packages with every helper packages that express depends on (around 50+ small packages/). 2.Create node_modules => It unpacks all those downloaded files into node_modules folder in your project root.locally.3. Records the setup => e.g when you do npm i express It adds "express" to the "dependencies" list in package.json and creates or updates package-lock.json.5.Reads 
 
#### module.exports = "myMultiplier" =>return an object when the exported module get imported using requirer(); module.exports Make a function available to other files ||
#### exports => also used to export values 
### require() => allow you to load the module in another file;
### fs => help you to interact directly with your computer's file system. It allow you read, write, append, streaming large file and watch for change. these are the few methods 
   *writeFile(), 
   *appendFile(), 
    *readFile()
   *writeFileSync()=> Create or replace fils content
   *appendFileSync()=> add another content from the last