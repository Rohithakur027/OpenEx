import { Router } from "express";

export const tradesRouter = Router();

tradesRouter.get("/", async (req, res) => {
    const { market } = req.query;
    // TODO: get from DB - for now return empty array
    res.json([]);
})
