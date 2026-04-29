const express = require('express');
const cors = require('cors');
const productoRoutes = require('./routes/productosRoutes');
const paypalRoutes = require('./routes/paypal.routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', productoRoutes);
app.use('/api/paypal', paypalRoutes);

module.exports = app;