const productModel = require("../../models/productModel.js")

async function getProductController(req, res){

    try {

     const allProduct =  await productModel.find().sort({createdAt : -1})

        res.json({
            message: "All products",
            error: false,
            success: true,
            data :allProduct
        })
        
    } catch (error) {
        return res.status(400).json({
            message: error.message || error,
            error: true,
            success:false
        })
    }
}

module.exports =  getProductController