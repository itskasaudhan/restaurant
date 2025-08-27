import express from 'express'
import { handleLogin, signup } from '../controller/userController.js';

const router=express.Router();

router.post("/login",handleLogin);
router.post("/signup",signup);

export default router;