const express = require('express'); 
const fs = require('fs');
const router = express.Router();

router.get("/",(req,res)=>{
    const products = fs.readFileSync("data/blogs.json");
    res.json(JSON.parse(products)); 
});
router.get("/:id",(req,res)=>{
    const blogs = JSON.parse(fs.readFileSync("data/blogs.json")).blogs;
    const blog=blogs.find(p=>p.id===parseInt(req.params.id));
    if(blog){
    res.json(blog);  
    }
    else{
        res.status(404).json({error: 'Blog Not Found'}); 
    }
});
router.post("/",(req,res)=>{
    const blogs=JSON.parse(fs.readFileSync("data/blogs.json"));
    const newBlog ={
        id:blogs[blogs.length - 1].id+1,
        name:req.body.name,
        price:req.body.price,   
        }
        const updatedBlogs=[...blogs,newBlog];
        fs.writeFileSync("data/blogs.json",JSON.stringify(updatedBlogs,null,2));
        res.status(201).json({message:"Blog Created Successfully"});
});

router.delete("/:id",(req,res)=>{
    const blogs=fs.readFileSync("data/blogs.json");
    const updatedBlogs=JSON.parse(blogs).filter((p)=>{
        return p.id!==parseInt(req.params.id);
    })
    fs.writeFileSync("data/blogs.json",JSON.stringify(updatedBlogs,null,2));
    res.status(200).json({message:'Blog Deleted Successfully'});
});

module.exports = router;