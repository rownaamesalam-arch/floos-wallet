import express from "express"
import { walletRouter } from "./wallets/wallet.route.js";

const app =express();
app.use(express.json())
app.get("/health",(req,res)=>{
    res.status(200).json({
        status:"ok"
    })
})

app.use(walletRouter)



export default app;