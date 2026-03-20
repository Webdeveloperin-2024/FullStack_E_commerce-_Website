const userModel = require("../../models/userModel")
const bcrypt = require("bcryptjs")

async function userSignUpController(req, res) {
    try {
        const { name, email, password } = req.body
        console.log("req.body", req.body)
        

        const user = await userModel.findOne({email})
        console.log("user",user)
        if (user) {
            throw new Error ("Already user exit")
        }
        if (!email) {
            throw new Error("please provide email")
        }

         if (!password) {
            throw new Error("please provide password")
        }
         if (!name) {
            throw new Error("please provide name")
        }

        const salt = bcrypt.genSaltSync(10)
        const hashPassword = bcrypt.hashSync(password, salt)
        
        if (!hashPassword) {
            throw new Error ("Something is Wrong")
        }

        const payload = {
            ...req.body,
            role:"GENERAL",
            password : hashPassword
        }

        const userData = new userModel(payload)
           const saveUser = await userData.save() 
       
        res.status(201).json({
            data: saveUser,
            success: true,
            error: false,
            message :"user created successfully"
         })
    } catch (error) {
        console.log("error",error)
        return res.json({
            message: error.message || error,
            error: true,
            success:false
        })
    }
}

module.exports =  userSignUpController