const express = require('express')
const fs = require('fs');
const router = express.Router();

router.get("/",(req,res)=>{
    const cart = fs.readFileSync("data/cart.json");
    res.json(JSON.parse(cart)); 
});


router.post("/",(req,res)=>{
    const cart = req.body;
    fs.writeFileSync("data/cart.json",JSON.stringify(cart,null,2));
    res.status(200).json({message:"Cart Updated Successfully"});
});

router.delete("/",(req,res)=>{
    fs.writeFileSync("data/cart.json",JSON.stringify({},null,2));
    res.status(200).json({message:'Cart Cleared Successfully'});
});

module.exports = router;
