import { Router } from "express";
import { validate } from "@/middlewares";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "title": { type: "string", minLength: 8 }
  },
  required: ["title"]
});

router.post("/auctions", schema, (req, res) => {
  if (!req.user) {
    return res.error(401);
  }
  res.json(null);
});

export default router;
