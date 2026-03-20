async function userLogoutController(req, res) {

    try {

        res.clearCookie("token")
        
        res.json({
            message: "Logged out successfully",
            error: false,
            success: true,
            data:[]
        })
        
    } catch (error) {
        return res.json({
            message: error.message || error,
            error: true,
            success:false
        })
    }
}

module.exports = userLogoutController