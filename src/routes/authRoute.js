import express from "express";
import AuthController from "../controllers/authController.js";

const router = express.Router();

router.post("/admin/login", AuthController.loginAdmin);
router.post("/customers/login", AuthController.loginCustomer);
router.post("/customers/regist", AuthController.registCustomer);

export default router;
