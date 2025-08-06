
// const fs = require('fs');

// fs.readFile('sample.txt', 'utf-8', (err, data) => {
//     if (err) {
//         console.log("Error reading file:", err);
//     } else {
//         console.log(data);
//     }
// });

var fs=require('fs');
str="welcome to mean";
fs.writeFile('C:/Users/talla/OneDrive/Desktop/sample.text',str,'utf-8',(err,data)=>{
    if(err){
        console.log(err);
    }
    console.log("written ....");
});

// var os=require('os');
// console.log(os.hostname());

// var os=require('fs');
// console.log(os.readdirsync("./"));