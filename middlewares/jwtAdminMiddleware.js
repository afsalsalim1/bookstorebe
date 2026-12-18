const jwt = require('jsonwebtoken')
const jwtMiddleware = async(req,res,next)=>{
 try {
    let token = req.headers.authorization.split(' ')[1]
    if(token){
        //validate
        let decoded =jwt.verify(token,process.env.jwtSecret)
      
        if(decoded){
            if(decoded.userType=="admin"){
               req.userMail =decoded.email
            next()
            }else{
                res.status(403).json({message:'Only admin can access this operation'})
            }
            

        }else{
            res.status(403).json({message:'invalid token Login again'})
        }
    }else{
        res.status(401).json({message:'token missing,login and try'}) 
    }
 } catch (error) {
    console.log(error)
    res.status(500).json({message:'something went wrong while validating token'})
 }
 
 
}

module.exports =jwtMiddleware







// In Express.js, next() is a callback function that passes control from the current middleware to the next middleware or route handler in the stack.