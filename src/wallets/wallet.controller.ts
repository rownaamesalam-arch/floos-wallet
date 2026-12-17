
import { Request, Response, NextFunction } from "express";
import { createwallet } from "./wallet.service.js";

export const walletcontroller = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.body) {
      return res.status(400).json({
        message: "request body is required"
      });
    }

    const { currency } = req.body;

    if (!currency) {
      return res.status(400).json({
        message: "currency required"
      });
    }

    if (typeof currency !== "string") {
      return res.status(400).json({
        message: "currency must be string"
      });
    }

    const allowcurrency = ["EGP", "USD"];

    if (!allowcurrency.includes(currency)) {
      return res.status(400).json({
        message: "unsupported currency"
      });
    }

    const wallet = await createwallet(currency);

    return res.status(201).json(wallet);

  } catch (error) {
    next(error);
  }
};
