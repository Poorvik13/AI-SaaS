import express from "express";  
import { getPublishCreations, getUserCreations, togglelikeCreations } from "../controllers/userController.js";
import { auth } from "../middlewares/auth.js";

const userRouter = express.Router();

userRouter.get('/get-user-creations', auth, getUserCreations)
userRouter.get('/get-published-creations', auth, getPublishCreations)
userRouter.post('/toggle-like-creations', auth, togglelikeCreations)

export default userRouter;