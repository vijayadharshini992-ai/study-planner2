const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));
console.log("MONGO_URI check:" + (process.env.MONGO_URI ? "irukku" : "illa"));
console.log("start:", process.env.MONGO_URI.slice(0,15));
mongoose.connect( process.env.MONGO_URI|| "mongodb://localhost:27017/study-planner")
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/auth', require('./routes/auth'));
const sessionRoutes = require('./routes/session');
app.use('/api/sessions', sessionRoutes);



app.listen(process.env.PORT || 5000, () => console.log('Server running on ' + (process.env.PORT || 5000)));
