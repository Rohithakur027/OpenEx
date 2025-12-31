import { Router } from "express";

export const tickersRouter = Router();

tickersRouter.get("/", async (req, res) => {
  res.json([{
    symbol: "TATA_INR",
    lastPrice: "1000",
    high: "1050",
    low: "950",
    volume: "10000",
    priceChangePercent: "2.5"
  }]);
});
