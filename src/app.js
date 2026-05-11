const express = require('express');
const cookies = require('cookie-parser');
const app = express();
const cors = require('cors');

const authRoutes = require('./routes/Auth.routes');
const musicRoutes = require('./routes/music.routes');

app.use(express.json());
app.use(cors());
app.use(cookies());

app.use('/api/auth', authRoutes); 
app.use('/api/music', musicRoutes);
module.exports = app;