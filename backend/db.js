const express= require("express");
const mysql=require("mysql2");

const db= mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"EPMS"
})

if(db){
    console.log("out connection is ok")
}
else{
    console.log("our connection is not ok")
}
module.exports=db