import { Router } from "express";
import { validate } from "@/middlewares";
import { dex } from "@/services";

const router = Router();

interface SearchPayload {
  text: string;
}

const schema = validate<SearchPayload>({
  type: "object",
  properties: {
    "text": { type: "string" }
  },
  required: ["text"]
});

router.post("/search", schema, async (req, res) => {
  res.json({
    ...await dex.search(req.body.text)
  });
});

export default router;
