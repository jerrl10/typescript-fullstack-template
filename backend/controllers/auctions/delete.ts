import { Router } from "express";

const router = Router();

router.delete("/auctions/:id", (req, res) => {
  if (!req.user) {
    return res.error(401);
  }
  res.json(null);
});

export default router;
