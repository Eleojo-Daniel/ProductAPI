import express from 'express';
import { getProducts,createProducts, getOneProduct, deleteProduct, updateProduct } from '../controllers/product.js';
//Generating random ID
//import { v4 as uuidV4} from 'uuid';

const router = express.Router();

// Middleware
router.use(express.json());



router.get('/products',getProducts)

// Creating Products

router.post('/products', createProducts)

//Getting products by ID
router.get('/products/:id',getOneProduct)

//Deleting a product

router.delete('/products/:id', deleteProduct)

//Updating a product

router.put('/products/:id', updateProduct)


export default router