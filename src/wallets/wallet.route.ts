import { Router } from "express";
import { walletcontroller } from "./wallet.controller.js";

export const walletRouter = Router();

walletRouter.post("/wallets",walletcontroller)

