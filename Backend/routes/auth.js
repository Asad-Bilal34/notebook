const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
var userfetch = require('../middleware/userfetch')
const jwt_secret='asadisagood$boy';    


// Router:1 create a user 
router.post('/createuser', [
    body('name','Enter a valid name').isLength({ min: 4 }),
    body('email','Enter a valid email').isEmail(),
    body('password','Password must be atleast 5 characters').isLength({ min: 5 }),
], async (req, res) => {
    
    // if error occured return bad request
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({success:false, error: error.array() });
        
    }
    try{
        // check user email exists
        let user = await User.findOne({ email: req.body.email });
        if (user) {
            return res.status(400).json({success:false, error: "sorry user exists with this email" });
        }
        // create a new user
        const salt =await bcrypt.genSalt(10);
        const secpass= await bcrypt.hash(req.body.password,salt)
        user = await User.create({
            name: req.body.name,
            password:secpass ,
            email: req.body.email
        });
        const data={
            user:{
                id:user.id
            }
        }
        const jwtdata= jwt.sign(data,jwt_secret);
        // console.log(jwtdata);
        
        
        res.json({jwtdata,success:true,message:"user created successfully"});
    }catch(error){
        // console.log(error.message)
        res.status(500).send("server error occured")
    }
   

    
});
// Router:2 user login 
router.post('/login', [
    body('email','Enter a valid email').isEmail(),
    body('password','Password can not be blank').exists(),
], async (req, res) => {
    // console.log("Request Body:", req.body);
    const error = validationResult(req);
    if (!error.isEmpty()) {
        return res.status(400).json({ error: error.array() });
        
    }

    const {email,password} = req.body;
    try{
        let user=await User.findOne({email});
        if(!user){
            
            return res.status(400).json({success:false,error:"Please try to login with correct cradintional"});
        }
        const passcompare= await bcrypt.compare(password,user.password);
        if(!passcompare){
            
            return res.status(400).json({success:false,error:"Please try to login with correct cradintional"});
        }
        const data={
            user:{
                id:user.id
            }
        }
        const jwtdata= jwt.sign(data,jwt_secret);
        
        res.json({success:true,jwtdata});
    }catch(error){
        // console.log(error.message)
        res.status(500).send("Server error occured")
    }
})
//  Router:3 get user detail post request
router.post('/getuser',userfetch,async(req,res) =>{
    try {
        const userid=req.user.id;
        const user= await User.findById(userid).select('-password')
        res.send(user)
    } catch (error) {
        console.error(error.message);
        res.status(500).send("internal server error")
    }
})
module.exports = router;
