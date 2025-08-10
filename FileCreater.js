
import readline from "readline";
import fs from "fs";

//const fs = require("fs");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,

})


const fileCreater = () =>{
    rl.question("Enter your fileName: ", (fileName) =>{
        rl.question("Enter the content: ",(content) =>{
            fs.writeFile(`${fileName}.txt`, `${content}`, (err)=>{
            if(err){
                console.log(`Error While Loading your Message. ${err.message} }`);
            }
            else{
                console.log(`File ${fileName}.txt has been created.`);
            }
            rl.close();
        })
    });

}
    )}

fileCreater();