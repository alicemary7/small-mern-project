import Product from "../models/productModel.js";

export const createProduct = async (req, res) => {
  try {
    const { product_name, price, description, image } = req.body;

    const newProduct = new Product({
      product_name,
      price,
      description,
      image
    });

    await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};