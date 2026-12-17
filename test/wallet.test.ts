import app from "../src/app.js"
import request from "supertest"
import {describe, it , expect }  from "vitest"
import { createwallet } from "../src/wallets/wallet.service.js"
import { getWalletsCount } from "../src/wallets/wallet.service.js"

describe(" POST /wallets" ,()=>{
    it("should create a wallet successfully" ,async()=>{
        const response =await request(app).post("/wallets").send({currency:"EGP"})

        expect(response.status).toBe(201)
        expect(response.body).toHaveProperty("id")
        expect(response.body.currency).toBe("EGP")
        expect(response.body.balance).toBe(0)
    })
})

describe("POST /wallets" ,()=>{
    it(" should rejected create wallet with invaild currency" ,async()=>{
          const walletsBefore =await  getWalletsCount()
        const response = await request(app).post("/wallets").send({currency:"xyz"})
        expect(response.status).toBe(400)
         const walletsAfter = await getWalletsCount()
        expect(response.body.message).toBeDefined()
        expect(walletsAfter).toBe(walletsBefore);
    })
})