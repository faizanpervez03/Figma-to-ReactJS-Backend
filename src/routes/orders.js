import express from "express";
import * as ctrl from "../controllers/ordersController.js";

const router = express.Router();

router.get("/", ctrl.listOrders);
router.post("/", ctrl.createOrder);
router.get("/:id", ctrl.getOrder);
router.put("/:id", ctrl.updateOrder);
router.delete("/:id", ctrl.deleteOrder);
router.put("/:id/status", ctrl.updateOrderStatus);

export default router;
