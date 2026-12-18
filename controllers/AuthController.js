const userModel = require("../models/userModel");
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
exports.registerController = async(req,res)=>{
    try {
        
        let {userName,password,email} = req.body

        let existingUser = await userModel.findOne({email})

        if(existingUser){
            res.status(409).json({message:'user with this email id already exists'})
        }else{

            let hashedPSWD = await bcrypt.hash(password,12) 

            let newUser = new userModel({userName,password:hashedPSWD,email})
            await newUser.save()
            res.status(201).json({message:'Registration successful',newUser})

        }

    } catch (error) {
        console.log(error)
        res.status(500).json({message:'Something went wrong in the server'})
    }
}


exports.loginUser = async(req,res)=>{
    try {
        
        let {email,password} = req.body

        let existingUser = await userModel.findOne({email})

        if(existingUser){
            let ispswdMatch=await bcrypt.compare(password,existingUser.password)
            if(ispswdMatch){
                //loginlogic
                let payload ={
                    userName:existingUser.userName,
                    email:existingUser.email,
                    userType :existingUser.userType
                }
                let token = jwt.sign(payload,process.env.jwtSecret)
                let user = {
                    profilePic:existingUser.profilePic,
                    userName:existingUser.userName,
                    bio:existingUser.bio,
                      userType :existingUser.userType
                }
                res.status(200).json({message:'Login Successfull',token,user})
            }else{
                res.status(401).json({message:"Invalid password"})
            }

        }else{
            res.status(401).json({message:'user with this email id is not registered'})
        }

    } catch (error) {
        console.log(error)
        res.status(500).json({message:'Something went wrong in the server'})
    }
}
exports.googleLoginApi = async (req,res)=>{
    try {
          let {email,userName,profilePic} = req.body
          let existingUser= await userModel.findOne({email})
          console.log(existingUser)
           if(existingUser){
             //loginlogic
                let payload ={
                    userName:existingUser.userName,
                    email:existingUser.email,
                    userType :existingUser.userType
                }
                let user = {
                    profilePic:existingUser.profilePic,
                    userName:existingUser.userName,
                    bio:existingUser.bio,
                      userType :existingUser.userType
                }
                let token = jwt.sign(payload,process.env.jwtSecret)
                res.status(200).json({message:'Login Successfull',token,user})



           }else{
             let newUser = new userModel({email,userName,profilePic,password:'ggvghf'})
             await newUser.save()
             let payload ={
                    userName:newUser.userName,
                    email: newUser.email,
                    userType :newUser.userType
                }
                let token = jwt.sign(payload,process.env.jwtSecret)

                let user={
                    userName:newUser.userName,
                    profilePic:newUser.profilePic,
                    bio:newUser.bio,
                      userType :newUser.userType

                }
                res.status(200).json({message:'Login Successfull',token,user})
           }

    } catch (error) {
           console.log(error)
        res.status(500).json({message:'Something went wrong in the server'})
    
        
    }
}