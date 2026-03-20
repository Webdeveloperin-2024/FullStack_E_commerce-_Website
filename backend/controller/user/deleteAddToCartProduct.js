const  addToCartModel = require("../../models/cardProduct.js")

const deleteAddToCartProduct = async (req, res) => {
   
    try {
        const currentUserId = req.userId

        const addToCartProductId = req.body._id
         
        const deleteProduct = await addToCartModel.deleteOne({_id :addToCartProductId })

        res.json({
            message: "Product Deleted from Cart",
            error: false,
            success: true,
            data : deleteProduct
        })
        
    } catch (error) {
        return res.json({
            error: error.message || error,
            error: false,
            success :true
        })
    }
}

module.exports = deleteAddToCartProduct