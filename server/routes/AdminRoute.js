import express from "express"
import { Login } from "../controllers/AdminController.js";

const router = express.Router();

// 1. Admin Login
router.post('/', Login);



// 3. Public route: anyone can view products
// router.get('/products', async (req, res) => {
//   const products = await Product.find().sort({ createdAt: -1 });
//   res.json(products);
// });

// 4. Protected route: only logged-in admin can add a product
// router.post('/products', verifyAdmin, async (req, res) => {
//   try {
//     const created = await Product.create(req.body);
//     res.status(201).json(created);
//   } catch (err) {
//     res.status(400).json({ message: 'Could not create product', error: err.message });
//   }
// });

export default router;