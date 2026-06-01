require('dotenv').config();

const express = require('express');

const cors = require('cors');

const connectDB = require('./config/db');

const usersRouter = require('./routes/users');

const postsRouter = require('./routes/posts');

connectDB();

const app = express();

const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());

app.get('/', (req, res) => {

  res.json({
    message: 'Blog API v1.0'
  });

});

app.use('/users', usersRouter);

app.use('/posts', postsRouter);

app.use((req, res) => {

  res.status(404).json({
    message: 'Not found'
  });

});

app.use((err, req, res, next) => {

  res.status(500).json({
    message: err.message
  });

});

app.listen(PORT, () => {

  console.log(`Server running on http://localhost:${PORT}`);

});