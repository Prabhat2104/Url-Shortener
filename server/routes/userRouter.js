import express from "express";
import {protectRoute} from "../middleware/auth.js";
import {signup,login} from "../controllers/userControllers.js";
import {generateShortUrl} from "../controllers/URLControllers.js";
import {urlExists} from "../middleware/urlexists.js";

const userRouter = express.Router();

userRouter.post("/signup",signup);
userRouter.post("/login",login);
userRouter.post("/generateURL",protectRoute, generateShortUrl);


export default userRouter;