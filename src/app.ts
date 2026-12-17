import express from "express"
import { walletRouter } from "./wallets/wallet.route.js";
import { type ErrorRequestHandler } from "express";
const app =express();
app.use(express.json())
app.get("/health",(req,res)=>{
    res.status(200).json({
        status:"ok"
    })
})

app.use(walletRouter)

const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    return next(err);
  }

  return res.status(500).json({
    message: "Internal server error"
  });
};

app.use(errorHandler);

export default app;