const supratheeka=require('./secondnode.js');
const os = require('os');
const fs = require('fs');
const express = require('express');

// function sayHello() {
//     console.log("Hello, World!");
// }
// sayHello();

// const isExisting=supratheeka.checkForUser();
// if(isExisting){
//     console.log("User exits already");
// }
// else{
// supratheeka.rigisterUser();
// }
// console.log(os.freemem());
// console.log(os.hostname());
// fs.writeFile('./file1.txt', 'Hello World', (err) => {
//     if (err) {
//         console.log('error occured');
//         return;
//     }
//     console.log('file created successfully');
// });  
// fs.readFile('./file1.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.log('error occured');
//         return;
//     }
//     console.log('Data in file:',data);
// });
// server ni start cheyadaniki vadutham
const app = express();
//get is used for reading
app.get('/' ,(req,res) => {
    res.send("Hey,welcome to the server")
})
app.get('/saybye',(req,res) =>{
     console.log("incoming requist")
     res.send("okay,bye!")
   
})
app.post('/saybye',(req,res) => {
    console.log("created sucessfully")
    res.send("created sucessfully")
})
app.put('/saybye',(req,res) => {
    console.log("post route")
    res.send("update route")
})
app.delete('/saybye',(req,res) =>{
    res.send("delete the message")
})


app.listen(3000, () => {
    console.log('Server is running on port 3000'); 
}) 


