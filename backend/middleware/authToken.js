const jwt = require("jsonwebtoken")


async function authToken(req, res,next) {
    
    try {

        const token = req.cookies?.token
   console.log("token     -",token)
        if (!token) {
            return res.status(200).json({
                message: "Please login...!",
                error: true,
                success:false
            })
        }
        
        jwt.verify(token, process.env.TOKEN_SECRET_KEY, function (err, decoded) { 
            console.log(err)
            console.log("decoded",decoded)
             if (err) {
            console.log("error auth" , err)
        }
        req.userId = decoded?._id
       
        next()
       
        })  
      

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
            data :[]
        })
    }
}

module.exports = authToken