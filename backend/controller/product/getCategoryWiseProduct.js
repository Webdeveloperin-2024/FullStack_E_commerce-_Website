const productModel = require("../../models/productModel.js")

const getCategoryWiseProduct = async (req, res) => {
    
    try {

        const { category } = req?.body || req?.query
        const product = await productModel.find({ category })
        
        res.json({
            data: product,
            message: "Product",
            success: true,
            error:false
        })
        
    } catch (error) {
        return res.status(400).json({
            essage: error.message || error,
            error: true,
            success:false
        })
    }
}

module.exports = getCategoryWiseProduct