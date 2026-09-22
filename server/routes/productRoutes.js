import express from 'express';
import Product from '../models/Product.js';
import { initialProducts } from '../seedData.js';

const router = express.Router();
let memoryProducts = [...initialProducts];

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const { category, fabric, minPrice, maxPrice, search } = req.query;
    let products;
    
    try {
      let query = {};
      if (category && category !== 'All Collections') query.category = category;
      if (fabric && fabric !== 'All Fabrics') query.fabric = fabric;
      if (search) query.name = { $regex: search, $options: 'i' };
      
      products = await Product.find(query).sort({ createdAt: -1 });
      if (!products || products.length === 0) {
        products = memoryProducts;
      }
    } catch {
      products = memoryProducts;
    }
    
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    let product;
    try {
      product = await Product.findById(req.params.id);
    } catch {
      product = memoryProducts.find(p => p._id === req.params.id || p.id === req.params.id);
    }
    
    if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
    res.json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// POST /api/products
router.post('/', async (req, res) => {
  try {
    const newProductData = req.body;
    let savedProduct;
    try {
      const product = new Product(newProductData);
      savedProduct = await product.save();
    } catch {
      savedProduct = { _id: 'prod_' + Date.now(), ...newProductData, createdAt: new Date() };
      memoryProducts.unshift(savedProduct);
    }
    res.status(201).json({ success: true, message: 'Product created successfully', data: savedProduct });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// DELETE /api/products/:id
router.delete('/:id', async (req, res) => {
  try {
    try {
      await Product.findByIdAndDelete(req.params.id);
    } catch {
      memoryProducts = memoryProducts.filter(p => p._id !== req.params.id);
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
