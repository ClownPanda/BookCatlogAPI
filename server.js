const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();
dotenv.config();
//port 
const port = process.env.PORT || 5000

//db
require("./db/connection");

// middlewares 
app.use(express.json());
app.use(cors());

//Required Routes
const bookRoutes = require('./routes/bookRoutes');
const userRoutes = require('./routes/userRoutes');



//Routes
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);



//server
app.listen(port, () => {
    console.log(`Server is running at ${port}`);
});