
import { pool } from "../config/database.js";

type Wallet = {
  id: string;
  currency: string;
  balance: number;
};

export const createwallet = async (
  currency: string
): Promise<Wallet> => {
  const result = await pool.query(
    `INSERT INTO wallets (currency, balance)
     VALUES ($1, $2)
     RETURNING id, currency, balance`,
    [currency, 0]
  );

  const wallet = result.rows[0];

  return {
    id: wallet.id,
    currency: wallet.currency,
    balance: Number(wallet.balance),
  };
};

export const getWalletsCount = async (): Promise<number> => {
  const result = await pool.query(
    "SELECT COUNT(*) FROM wallets"
  );

  return Number(result.rows[0].count);
};

