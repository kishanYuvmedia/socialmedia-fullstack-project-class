const express = require('express');
const connectDB = require('./connection/mongodb');
const userController = require('./controller/userController');
const app = express();
const port = 3001;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connectDB()
  app.post('/insertUser', userController.insertUser);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
