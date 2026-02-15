import { Router } from "express";
import { validate } from "@/middlewares";
import { dex } from "@/services";

const router = Router();

interface PricesPayload {
  variants: string[];
  dates?: {
    from: string;
    to: string;
  };
  currency?: string;
}

const schema = validate<PricesPayload>({
  type: "object",
  properties: {
    "variants": {
      type: "array",
      items: { type: "string" },
      minItems: 1
    },
    "dates": {
      type: "object",
      properties: {
        "from": { type: "string" },
        "to":   { type: "string" },
      },
      required: ["from", "to"]
    },
    "currency": {
      type: "string"
    }
  },
  required: ["variants"]
});

router.post("/prices", schema, async (req, res) => {
  res.json({
    ...await dex.prices(req.body.variants, req.body.dates, req.body.currency)
  });
});

export default router;
