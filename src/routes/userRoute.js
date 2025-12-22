import express from "express";
import UserController from "../controllers/userController.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.get("/", UserController.getUsers);
router.get("/:id", UserController.getUserById);
router.post("/", upload.single("foto"), UserController.createUser);
router.put("/:id", upload.single("foto"), UserController.updateUser);
router.delete("/:id", UserController.deleteUser);

export default router;
