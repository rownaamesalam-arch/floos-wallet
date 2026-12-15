import { Request, Response } from "express";
import { createwallet } from "./wallet.service.js";

export const walletcontroller = async(req:Request,res:Response)=>{
     if(!req.body){
        return res.status(400).json({
            message:"reqest body is required"
        })
     }
    const {currency} =req.body

    if(!currency){
        return res.status(400).json({
            message:"currency required"
        })
    }
    if(typeof currency !== "string"){
        return res.status(400).jsonp({
            message:"currency must be string"
        })
    }

    const allowcurrency =["EGP","USD"];
    if(!allowcurrency.includes(currency)){
        return res.status(400).json({
            message:"unsupported currency"
        })
    }
    const wallet = createwallet(currency)

    return res.status(201).json(wallet)
}