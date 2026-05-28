const express= require("express");
const db=require("../db");
const route=express.Router();



route.post("/", (req,res)=>{

    const {departmentCode ,  departmentName}=req.body;
     
     const sql="INSERT INTO Department (departmentCode ,departmentName) VALUES (?,?)";
     db.query(sql,[departmentCode,departmentName],(err,result)=>{
        if(err){
            res.status(500).json({message:"erro to departent inserction",err})
        }
        else{
            res.status(200).json({message:"to create department sucessfull ",result})
        }
     })
})
module.exports=route;