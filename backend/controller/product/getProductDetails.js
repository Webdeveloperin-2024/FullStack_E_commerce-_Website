const productModel = require ("../../models/productModel.js")

const getProductDetails = async (req, res) => {

    try {
  

        const { productId } = req.body || req.params
       
        const product = await productModel.findById(productId)

       
        res.json({
            data: product,
            message: "ok",
            error: false,
            success: true
        })
        
    } catch (error) {
        return res.json({
            message: error.message || error,
            error: true,
            success :false
        })
    }
    
}

module.exports = getProductDetails