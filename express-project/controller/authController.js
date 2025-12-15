const User = require('../models/User');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');

const jwtSecret = process.env.SECRET_KEY || 'default_secret_key';


module.exports.registerUser= async(req,res)=>{
    try{
        const {username,email,password}=req.body;
        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(400).json({error:"User with this email already exists"});
        } 
        const hashedPassword=await bcrypt.hash(password,10);
        const user=await User.create({username,email,password: hashedPassword});
        res.status(201).json({message:"User Registered Successfully",user});
    }catch(error){
        res.status(400).json({error: error.message});
    }
} 

module.exports.loginUser= async(req,res)=>{
    try{
        const {email,password}=req.body;

        if(!email || !password){
            return res.status(400).json({message:"Email and password are required"});
        }

        const user=await User.findOne({email});
        if(!user){
            return res.status(404).json({message:"User not found"});
        }
        // Debug logging to help diagnose invalid password issues in dev
        const isHashed = typeof user.password === 'string' && user.password.startsWith('$2');
        console.log('[Auth] Login attempt', {
            email,
            hasUser: !!user,
            storedPasswordPreview: typeof user.password === 'string' ? user.password.slice(0, 10) + '...' : null,
            isHashed,
        });
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(401).json({message:"Invalid password"});
        }

        const token=jwt.sign(
            { userId: user._id, email: user.email },
            jwtSecret,
            { expiresIn: '1h' }
        );
        res.status(200).json({message:"Login successful",token});
    }catch(error){
        res.status(500).json({message: error.message});
    }
}