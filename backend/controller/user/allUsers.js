const userModel = require("../../models/userModel")



async function allUsers(req, res) {

    try {
        console.log("userrid all users", req.userId)
        
        const allUsers = await userModel.find()


             res.json({
            message: "All users",
            success: true,
            data: allUsers,
            error : false
})

    } catch (error) {
        return res.status(400).json({
            message: error.message || error,
            error: true,
            success:false
        })
        
    }
}

module.exports = allUsers