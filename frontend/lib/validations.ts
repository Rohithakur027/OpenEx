import { z } from "zod";

// User Authentication Schemas
export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

// Trading Schemas
export const orderSchema = z.object({
    market: z.string().min(1, "Market is required"),
  
    side: z.enum(["buy", "sell"], {
      message: "Side must be buy or sell",
    }),
  
    type: z.enum(["limit", "market"], {
      message: "Type must be limit or market",
    }),
  
    price: z.number().positive("Price must be positive").optional(),
  
    quantity: z.number().positive("Quantity must be positive"),
  }).refine(
    (data) => {
      if (data.type === "limit") {
        return data.price !== undefined && data.price > 0;
      }
      return true;
    },
    {
      message: "Price is required and must be positive for limit orders",
      path: ["price"],
    }
  );
  

// Balance Schemas
export const balanceUpdateSchema = z.object({
  userId: z.string().cuid("Invalid user ID"),
  currency: z.string().min(1, "Currency is required"),
  amount: z.number().refine(
    (val) => !isNaN(val) && isFinite(val),
    "Amount must be a valid number"
  ),
});

// Market Data Schemas
export const marketSchema = z.object({
  symbol: z.string().regex(/^[A-Z]+_[A-Z]+$/, "Invalid market format (e.g., BTC_USD)"),
  baseCurrency: z.string().length(3, "Base currency must be 3 characters"),
  quoteCurrency: z.string().length(3, "Quote currency must be 3 characters"),
});

// API Response Schemas
export const userBalanceSchema = z.object({
  id: z.string().cuid(),
  userId: z.string(),
  currency: z.string(),
  available: z.number(),
  locked: z.number(),
  total: z.number(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const orderResponseSchema = z.object({
  id: z.string().cuid(),
  userId: z.string(),
  market: z.string(),
  side: z.literal("buy").or(z.literal("sell")),
  type: z.literal("limit").or(z.literal("market")),
  price: z.number().nullable(),
  quantity: z.number(),
  filledQuantity: z.number(),
  status: z.enum(["pending", "partial", "filled", "cancelled"]),
  createdAt: z.date(),
  updatedAt: z.date(),
});

// Type inference from schemas
export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type OrderInput = z.infer<typeof orderSchema>;
export type BalanceUpdateInput = z.infer<typeof balanceUpdateSchema>;
export type UserBalance = z.infer<typeof userBalanceSchema>;
export type OrderResponse = z.infer<typeof orderResponseSchema>;