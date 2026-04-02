require('dotenv').config();

const express = require('express');
const connectDB = require('./configs/database');

const productRoutes = require('./routes/productRoute');

const app = express();

app.use(express.json());

// connect to database
connectDB();

// routes
app.use('/api', productRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});