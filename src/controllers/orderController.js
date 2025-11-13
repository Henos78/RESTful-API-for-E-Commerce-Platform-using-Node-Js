// src/controllers/orderController.js
const { readData, writeData, generateId } = require("../db");

exports.createOrder = (req, res) => {
  try {
    const userId = req.user.id; // from JWT
    const {items} = req.body; // array of { productId, quantity }
    
    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: "Order items must be a non-empty array" });
    }

    // Load existing data
    const products = readData("products");
    const orders = readData("orders");

    let totalPrice = 0;
    const updatedProducts = [...products];
    const orderProducts = [];

    // Check each product
    for (const item of items) {
      const product = updatedProducts.find((p) => p.id === item.productId);
      if (!product) {
        return res.status(404).json({ success: false, message: `Product not found: ${item.productId}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ success: false, message: `Insufficient stock for ${product.name}` });
      }

      // Deduct stock
      product.stock -= item.quantity;

      // Add to total price
      totalPrice += product.price * item.quantity;

      orderProducts.push({
        productId: product.id,
        name: product.name,
        quantity: item.quantity,
        price: product.price,
      });
    }

    // Create the new order
    const newOrder = {
      id: generateId(),
      userId,
      products: orderProducts,
      totalPrice,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    // Save data (simulate transaction)
    writeData("products", updatedProducts);
    orders.push(newOrder);
    writeData("orders", orders);

    return res.status(201).json({
      success: true,
      message: "Order created successfully",
      order: newOrder,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// GET /orders - View my order history
exports.getMyOrders = (req, res) => {
  try {
    const { readData } = require("../db");
    const orders = readData("orders");

    // Filter orders by current user
    const myOrders = orders.filter(order => order.userId === req.user.id);

    res.status(200).json({
      success: true,
      message: "My order history fetched successfully",
      count: myOrders.length,
      orders: myOrders
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching order history"
    });
  }
};
