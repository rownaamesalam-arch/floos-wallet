import { randomUUID } from "node:crypto";

type Wallet ={
    id:string,
    currency:string,
    balance:number
}

const wallets :Wallet[] =[];

export const createwallet = (currency:string) : Wallet=>{
     const wallet:Wallet={
        id:randomUUID(),
        currency,
        balance:0
     }

     wallets.push(wallet)

     return wallet
}

export const getWalletsCount = ()=>
{
    return wallets.length
}
