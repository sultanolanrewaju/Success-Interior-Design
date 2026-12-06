import express from "express"
import { getOneProducts, getProducts,postProducts, updateProducts,deleteProducts } from "../controllers/ProductsController.js";
import upload from "../middlewares/ImageMiddleware.js";
import { verifyAdmin } from "../middlewares/AuthMiddleware.js"

const router = express.Router();

var uploadMiddleware = upload.single("image"); // Image field name


router.get("/",getProducts)
router.get("/:id",getOneProducts)

// Protected Routes
router.post("/",verifyAdmin,uploadMiddleware,postProducts);
router.patch("/:id",verifyAdmin,updateProducts);
router.delete("/",verifyAdmin,deleteProducts);

export default router;