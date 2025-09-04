const express = require("express");
const mongoose = require("mongoose");
const CategoryModel = require("../Modal/Category");

const router = express.Router();


router.post("/create",(req,res)=>{
    const body = req.body

    const cat = new CategoryModel(body);
    cat.save()
    .then((cat)=>{
        res.status(201).json(cat)
    }).catch((err)=>{
        console.log(err)
    })
})

router.get("/",(req,res)=>{
    CategoryModel.find()
    .then((cat)=>{
        res.status(200).json(cat)
    }).catch((err)=>{
        console.log(err)
    })
})

module.exports = router;