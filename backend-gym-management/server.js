require('dotenv').config();   

const express = require('express');
const cors = require('cors');
const memberRoutes = require('./routes/members');

const app = express();

// PORT from .env (fallback 3000)
const PORT = process.env.PORT || 3000;

//  MIDDLEWARES
app.use(express.json());
app.use(cors());

//  ROUTES
app.use('/members', memberRoutes);

//  ROOT CHECK (optional but useful)
app.get('/', (req, res) => {
  res.send('🚀 Gym API Running');
});

// SERVER START
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});