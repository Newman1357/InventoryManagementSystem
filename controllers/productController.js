const Product = require('../models/productModel');

// Create a new product
exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json(product);
}

// Get all products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.status(200).json(products);
}

// Get a single product by ID
exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
}

// Update a product by ID
exports.updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
}

// Delete a product by ID
exports.deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
}