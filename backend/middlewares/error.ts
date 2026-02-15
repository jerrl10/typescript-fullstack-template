import { RequestHandler } from "express";
import status from "statuses"

export const error = (): RequestHandler => {
  return async (req, res, next) => {
    res.error = (statusCode, message, details) => {
      res.status(statusCode);
      res.json({
        statusCode,
        error: status(statusCode),
        message,
        details
      });
    };
    next();
  };
}
