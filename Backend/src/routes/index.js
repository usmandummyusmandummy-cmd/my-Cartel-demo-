import express from "express";

// New authentication and user routes
import authRoutes from "./authRoutes.js";
import userRoutes from "./userRoutes.js";

// Legacy module routes (can be removed if not needed)
import productRoutes from "../modules/product/product.routes.js";
import orderRoutes from "../modules/order/order.routes.js";

const router = express.Router();

// Authentication routes (public)
router.use("/auth", authRoutes);

// User routes (protected)
router.use("/users", userRoutes);

// Other module routes
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);

export default router;