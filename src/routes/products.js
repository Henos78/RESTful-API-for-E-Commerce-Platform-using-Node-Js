const express = require('express');
const router = express.Router();
const { createProduct,getAllProducts,updateProduct,getProductById, deleteProduct } = require('../controllers/productController');
const { authenticate, requireAdmin } = require('../middlewares/authMiddleware');

// POST /products  (Admin only)
router.post('/', authenticate, requireAdmin("Admin"), createProduct);

//Update PUT products (Admin only)
router.put('/:id', authenticate, requireAdmin("Admin"), updateProduct);

//DELETE products(Admin only)
router.delete("/:id", authenticate, requireAdmin("Admin"), deleteProduct);

// GET /products for Users that are not Admin
router.get("/", getAllProducts); //list of all products
router.get("/:id", getProductById); //get poduct by id

module.exports = router;
