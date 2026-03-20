
const userModel = require("../../models/userModel.js")

async function updateUser(req, res) {

    try {

        const sessionUser = req.userId  //middleware


        const { userId, email, name, role } = req.body
        
        const payload = {
            ...(email && { email: email }),
            ...(name && { name: name }),
            ...(role && { role : role}),
            
        }

        const user = await userModel.findById(sessionUser)
        
        console.log("user.role",user.role)

        
        const updateUser = await userModel.findByIdAndUpdate(userId,payload)
          
        res.json({
            data: updateUser,
            message: "user updated",
            success: true,
            error:false

            })
            
            
        
        
    } catch (error) {
        return res.status(400).json({
            message: error.message || error,
            error: true,
            success:false
        })
    }

}

module.exports = updateUser