const uploadProductPermission = require("../../helpers/permission.js")
const  productModel=require("../../models/productModel.js")

async function UploadProductController(req, res) {

    try {

        const sessionUserId = req.userId
        if (!uploadProductPermission(sessionUserId)) {
            throw new Error("Permission denied")
        }




        const uploadProduct = new productModel(req.body)
       
        const saveProduct = await uploadProduct.save()

        res.status(201).json({
            message: "Product upload successfully",
            error: false,
            success: true,
            data :  saveProduct 
        })

        
    } catch (error) {
        return res.status(400).json({
            message: error.message || error,
            error: true,
            success:false
        })
        
    }
}

module.exports = UploadProductController