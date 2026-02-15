import { Router } from "express";

const router = Router();

router.get("/admin", (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  res.json({
    user: req.user
  });
});

export default router;
