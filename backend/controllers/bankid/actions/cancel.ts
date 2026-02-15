import { Router } from "express";
import { validate } from "@/middlewares";
import { bankid } from "@/services";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "orderRef": { type: "string" }
  },
  required: ["orderRef"]
});

router.post("/bankid/cancel", schema, async (req, res) => {
  res.json({
    success: await bankid.cancel(req.body.orderRef)
  });
});

export default router;
