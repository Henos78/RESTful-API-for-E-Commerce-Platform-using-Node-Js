const { readData, writeData, generateId } = require('../db');
const { createProductSchema } = require('../validators/productValidator');

//Ceating new products
exports.createProduct = (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;

    // Basic validation
    if (!name || name.length < 3) {
      return res.status(400).json({ success: false, message: "Name must be at least 3 characters long" });
    }
    if (!description || description.length < 10) {
      return res.status(400).json({ success: false, message: "Description must be at least 10 characters long" });
    }
    if (isNaN(price) || price <= 0) {
      return res.status(400).json({ success: false, message: "Price must be a positive number" });
    }
    if (isNaN(stock) || stock < 0) {
      return res.status(400).json({ success: false, message: "Stock must be a non-negative integer" });
    }

    const products = readData("products");

    const newProduct = {
      id: generateId(),
      name,
      description,
      price: parseFloat(price),
      stock: parseInt(stock),
      category,
      createdAt: new Date().toISOString()
    };

    products.push(newProduct);
    writeData("products", products);

    res.status(201).json({ success: true, object: newProduct });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// updating exisiting  products
exports.updateProduct = (req, res) => {
    try {
      const { id } = req.params;
      const { name, description, price, stock, category } = req.body;
  
      let products = readData("products");
      const productIndex = products.findIndex(p => p.id === id);
  
      // Check if product exists
      if (productIndex === -1) {
        return res.status(404).json({ success: false, message: "Product not found" });
      }
  
      const product = products[productIndex];
  
      // Validate fields if they exist
      if (name !== undefined && (typeof name !== "string" || name.trim().length < 3)) {
        return res.status(400).json({ success: false, message: "Name must be at least 3 characters" });
      }
      if (description !== undefined && (typeof description !== "string" || description.trim().length < 10)) {
        return res.status(400).json({ success: false, message: "Description must be at least 10 characters" });
      }
      if (price !== undefined && (isNaN(price) || price <= 0)) {
        return res.status(400).json({ success: false, message: "Price must be a positive number" });
      }
      if (stock !== undefined && (isNaN(stock) || stock < 0)) {
        return res.status(400).json({ success: false, message: "Stock must be a non-negative integer" });
      }
  
      // Update fields
      const updatedProduct = {
        ...product,
        name: name ?? product.name,
        description: description ?? product.description,
        price: price ?? product.price,
        stock: stock ?? product.stock,
        category: category ?? product.category,
        updatedAt: new Date().toISOString()
      };
  
      products[productIndex] = updatedProduct;
      writeData("products", products);
  
      return res.status(200).json({
        success: true,
        message: "Product updated successfully",
        object: updatedProduct
      });
  
    } catch (error) {
      console.error("Error updating product:", error);
      return res.status(500).json({ success: false, message: "Server error" });
    }
  };

// Get All Products (with pagination and search)
exports.getAllProducts = (req, res) => {
    try {
      let { page = 1, limit = 10, search = "" } = req.query;
  
      // Convert to integers
      page = parseInt(page);
      limit = parseInt(limit);
  
      // Read products from JSON file
      const products = readData("products");
  
      // Filter by search term (case-insensitive)
      let filteredProducts = products;
      if (search && search.trim() !== "") {
        const searchLower = search.toLowerCase();
        filteredProducts = products.filter(p =>
          p.name.toLowerCase().includes(searchLower)
        );
      }
      
      // Pagination logic
      const totalProducts = filteredProducts.length;
      const totalPages = Math.ceil(totalProducts / limit);
      const startIndex = (page - 1) * limit;
      const paginatedProducts = filteredProducts.slice(startIndex, startIndex + limit);
  
      return res.status(200).json({
        success: true,
        message: "Products fetched successfully",
        object: {
          currentPage: page,
          pageSize: limit,
          totalPages,
          totalProducts,
          products: paginatedProducts,
        },
        errors: null,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching products",
        errors: [error.message],
      });
    }
  };

  // Get Product Details by ID
exports.getProductById = (req, res) => {
    try {
      const { id } = req.params;
      const products = readData("products");
  
      const product = products.find((p) => p.id === id);
  
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${id} not found`,
          object: null,
          errors: ["Product not found"],
        });
      }
  
      return res.status(200).json({
        success: true,
        message: "Product fetched successfully",
        object: product,
        errors: null,
      });
    } catch (error) {
      console.error("Error fetching product:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while fetching product details",
        object: null,
        errors: [error.message],
      });
    }
  };

  // Delete Product (Admin only)
exports.deleteProduct = (req, res) => {
    try {
      const { id } = req.params;
      const products = readData("products");
  
      const productIndex = products.findIndex((p) => p.id === id);
      if (productIndex === -1) {
        return res.status(404).json({
          success: false,
          message: `Product with ID ${id} not found`,
          object: null,
          errors: ["Product not found"],
        });
      }
  
      // delete a product
      const deletedProduct = products.splice(productIndex, 1)[0];
      writeData("products", products);
  
      return res.status(200).json({
        success: true,
        message: `Product '${deletedProduct.name}' deleted successfully`,
        object: null,
        errors: null,
      });
    } catch (error) {
      console.error("Error deleting product:", error);
      return res.status(500).json({
        success: false,
        message: "Server error while deleting product",
        object: null,
        errors: [error.message],
      });
    }
  };