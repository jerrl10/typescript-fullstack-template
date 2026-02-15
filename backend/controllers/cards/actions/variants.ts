import { dex } from "@/services";
import { Router } from "express";

const router = Router();

router.get("/cards/variants/:id", async (req, res) => {
  res.json({
    ...await dex.getVariant(req.params.id)
  });
});

export default router;
