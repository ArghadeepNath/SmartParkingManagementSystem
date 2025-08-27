const express = require("express");
const fs=require("fs")
const app=express();
const Smart = require("../models/smartmodel");


exports.getinfo= async(req,res)=>{
    try{
        const smart1 = await Smart.find();
        res.status(200).json({
            status:"success",
            length:smart1.length,
            data:{
                smart1:smart1
            }
        })

    }catch(err){
        res.status(400).json({
            status:"fail",
            message:err.message
        })
    }
    
}

exports.createinfo= async(req,res)=>{

    try{
        const smart2 =await Smart.create(req.body)
        // console.log(movie);
        res.status(201).json({
            status:"success",
            data:{
                smart2:smart2
            }
        })
    }catch(err){
        res.status(400).json({
            status:"fail",
            message:err.message
        })
    }
}

exports.deleteinfo = async()=>{
    try{
        await Smart.deleteMany()
        console.log("data deleted successfully");
    }catch(err){
        console.log(err.message)
    }
}

