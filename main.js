const express = require('express');
const connectDB = require('./connection/mongodb');
const {userController} = require('./controller/index');
const app = express();
const port = 3001;
// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
connectDB()
app.post('/insertUser', userController.insertUser);
app.post('/updateUser/:id', userController.updateUser);
app.get('/deleteUser/:id', userController.deleteUser);
app.get('/getAllUser',userController.getAllUsers);
app.get('/getUserById/:id',userController.getUserById);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
