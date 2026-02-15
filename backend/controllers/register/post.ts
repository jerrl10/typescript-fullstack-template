import { Router } from "express";
import { validate } from "@/middlewares";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "bankid":   { type: "string" },
    "name":     { type: "string" },
    "email":    { type: "string", transform: ["toLowerCase"] },
    "password": { type: "string", minLength: 8 }
  },
  required: ["bankid", "name", "email", "password"]
});

router.post("/register", schema, async (req, res) => {
  console.log({
    body: req.body
  });

  res.sendStatus(200);
});

export default router;
