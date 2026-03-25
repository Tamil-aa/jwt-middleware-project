const express = require('express');
const connectDB = require('./config/db');

const app = express();
app.use(express.json());

// DB connect
connectDB();

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/api', authRoutes);

app.listen(5000, () => console.log("Server running on 5000"));