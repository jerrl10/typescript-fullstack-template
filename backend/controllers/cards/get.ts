import { dex } from "@/services";
import { Router } from "express";

const router = Router();

router.get("/cards/:id", async (req, res) => {
  res.json({
    ...await dex.getCard(req.params.id)
  });
});

export default router;
