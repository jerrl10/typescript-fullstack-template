import { Router } from "express";

const router = Router();

router.post("/auctions/:id/unwatch", (req, res) => {
  if (!req.user) {
    return res.error(401);
  }
  res.json(null);
});

export default router;
