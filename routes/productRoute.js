const express = require('express');
const productRouter = express.Router();
const upload = require("../middlewares/multer")
const { auth } = require('../middlewares/auth');

const {
  addProduct,
  getAllProducts,
  updateProduct,
  deleteProduct,
  filterProducts
} = require('../controllers/productController');

productRouter.post('/addProduct', auth, upload.single('image'), addProduct);
productRouter.get('/getAllProducts', auth, getAllProducts);
productRouter.patch('/updateProduct/:id', auth, upload.single('image'), updateProduct);
productRouter.delete('/deleteProduct/:id', auth, deleteProduct);
productRouter.get('/filterProduct', filterProducts);

module.exports = productRouter;
