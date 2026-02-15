import _ from "lodash";
import { RequestHandler } from "express";
import { session } from "@/services";

export const auth = (): RequestHandler => {
  return async (req, res, next) => {
    const token = req.cookies?.token;
    if (token) {
      req.token = token;
      req.user = await session.get(token);
    }
    req.userHasClaim = (key: string) => _.isArray(req.user?.claims) && req.user.claims.includes(key);
    req.isAdmin = () => req.userHasClaim("Admin");
    next();
  };
}
