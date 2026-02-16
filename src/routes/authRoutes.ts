import express from "express";
import { register, login } from "../controllers/authController";
import { registerValidation, loginValidation } from "../validators/authValidator";
import { validate } from "../middleware/validationMiddleware";

const router = express.Router();

router.post("/register", registerValidation, validate, register);
router.post("/login", loginValidation, validate, login);

export default router;
