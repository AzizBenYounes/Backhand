const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/connectDB');

const app = express();

// Middleware
app.use(express.json());

// CORS configuration
app.use(cors({
  origin: 'http://localhost:3000', // frontend URL
  credentials: true,               // allow cookies if needed
}));

// Connect DB
connectDB();

// Routes
app.use('/api/auth', require('./routes/auth.route.js'));

app.use("/api/orders", require("./routes/orders")); // ✅ Add this
app.use("/api/products", require("./routes/products")); // ✅ Add this

// Test route
app.get('/test', (req, res) => {
  res.send("Backend is working!");
});

// Start server
const PORT = process.env.PORT || 5600;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
