require('dotenv').config();
const express = require('express');
const morgan = require("morgan");
const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json());
app.use(morgan("tiny"));

// product routes
const productRoutes = require('./routes/products');
app.use('/products', productRoutes);

//orders route
const orderRoutes = require("./routes/orders");
app.use("/orders", orderRoutes);

//Authentication for users
const authRoutes = require("./routes/auth");
app.use("/auth", authRoutes);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT} ....`);
});
