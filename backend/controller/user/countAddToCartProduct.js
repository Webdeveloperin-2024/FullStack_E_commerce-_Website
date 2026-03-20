const addToCartModel = require("../../models/cardProduct.js")

const countAddToCartProduct = async (req, res) => {

    try {
        const userId = req.userId

        const count = await addToCartModel.countDocuments({
            userId : userId

        })

        res.json({
            data: {
                count : count
            },
            message: "ok",
            error: false,
            success : true

        })
        
    } catch (error) {
        return res.json({
            message: error.message || error,
            error: true,
            success : false
        })
    }
    
}

module.exports = countAddToCartProduct