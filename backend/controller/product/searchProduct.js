const productModel = require("../../models/productModel.js")


const searchProduct = async (req, res) => {
    try {

        const query = req.query.q

        console.log("query controller", query)
        const regex = new RegExp(query,"i", "g")
        
        const product = await productModel.find({
            "$or": [
                {
                    productName : regex
                },
                {
                    category : regex
                }
            ]
        })

        res.json({
            data: product,
            message: "Search product list",
            error: false,
            success :true
        })

    } catch (error) {
        return Response.json({
            message: error.message || error,
            error: true,
            success: false
        })
    }
}

module.exports = searchProduct