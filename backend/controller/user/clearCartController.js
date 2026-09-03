const addToCartModel = require("../../models/cardProduct.js");

const clearCartController = async (req, res) => {
  try {
    await addToCartModel.deleteMany({
      userId: req.userId,
    });

    res.json({
      message: "Cart cleared",
      success: true,
      error: false,
    });
  } catch (error) {
    res.json({
      message: error.message,
      success: false,
      error: true,
    });
  }
};

module.exports = clearCartController;