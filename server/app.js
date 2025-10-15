
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection with better error handling and options
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/greenrituals', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
      family: 4 // Use IPv4, skip trying IPv6
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Fallback to local MongoDB if Atlas fails
    try {
      const fallbackConn = await mongoose.connect('mongodb://localhost:27017/greenrituals', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`Fallback: Connected to local MongoDB: ${fallbackConn.connection.host}`);
    } catch (fallbackError) {
      console.error(`Fallback connection failed: ${fallbackError.message}`);
      console.log('Please ensure MongoDB is running locally or check your Atlas connection string');
    }
  }
};

connectDB();

app.use('/api/contact', require('./routes/contact'));
app.use('/api/menu', require('./routes/menu'));
const orderRoutes = require('./routes/order');
app.use('/api/orders', orderRoutes);


const PORT = process.env.PORT || 5000;

app.listen(process.env.PORT || 5000, () => {
  console.log(`Server running on http://localhost:${process.env.PORT || 5000}`);
});
