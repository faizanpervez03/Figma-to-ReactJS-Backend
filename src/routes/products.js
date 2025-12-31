import express from "express";
import { upload } from "../middleware/upload.js";
import * as ctrl from "../controllers/productsController.js";

const router = express.Router();

router.get("/", ctrl.listProducts);
router.post("/", upload.single("image"), ctrl.createProduct);
router.put("/:id", upload.single("image"), ctrl.updateProduct);
router.delete("/:id", ctrl.deleteProduct);

export default router;
