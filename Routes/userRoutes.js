import { createUser } from "../Controller/userController";
import express from 'express'

const userRoute = express.Router();
userRoute.post('/signup',createUserController);

export default userRoute