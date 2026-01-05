import { Router } from "express";

export const tickersRouter = Router();

tickersRouter.get("/", async (req, res) => {
  res.json([
    {
      symbol: "TATA_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "RELIANCE_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "INFY_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "HDFC_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "ICICI_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "ITC_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "WIPRO_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "TCS_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "BAJAJ_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "MARUTI_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "KOTAK_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    },
    {
      symbol: "AXIS_INR",
      lastPrice: "0",
      high: "0",
      low: "0",
      volume: "0",
      priceChangePercent: "0"
    }
  ]);
});
