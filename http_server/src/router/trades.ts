import { Router } from "express";
import { usermiddleware } from "../middleware";
import { CLOSEDORDERS, ORDERS } from "../data";
import rateLimit from "express-rate-limit";

export const tradesRouter = Router();

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: "Too many requests from this IP, please try again after 15 minutes",
  standardHeaders: true,
  legacyHeaders: false,
});

tradesRouter.use(apiLimiter);

tradesRouter.get("/open", usermiddleware, (req, res) => {
  //@ts-ignore
  const userid = req.userId;
  if (!ORDERS[userid]) {
    return res.status(200).json({
      trades: [],
    });
  }

  const formattedTrades = Object.entries(ORDERS[userid]).map(
    ([orderId, order]) => ({
      orderId,
      type: order.type,
      margin: order.margin,
      leverage: order.leverage,
      asset: order.asset,
      openPrice: order.openPrice,
      takeProfit: order.takeProfit,
      stopLoss: order.stopLoss,
      liquidationPrice: order.liquidationPrice,
    }),
  );

  return res.status(200).json({
    trades: formattedTrades,
  });
});

tradesRouter.get("/", usermiddleware, (req, res) => {
  //@ts-ignore
  const userid = req.userId!;

  if (!CLOSEDORDERS[userid]) {
    return res.status(200).json({
      trades: [],
    });
  }

  const formattedtrades = Object.entries(CLOSEDORDERS[userid] ?? {}).map(
    ([orderId, order]) => ({
      orderId,
      type: order.type,
      margin: order.margin,
      leverage: order.leverage,
      openPrice: order.openPrice,
      closePrice: order.closePrice,
      pnl: order.pnl,
    }),
  );

  return res.status(200).json({
    trades: formattedtrades,
  });
});

tradesRouter.post("/orders", (req, res) => {
  const query = req.query;
});
