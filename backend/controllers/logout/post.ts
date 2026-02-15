import { Router } from "express";
import { session } from "@/services";

const router = Router();

router.post("/logout", async (req, res) => {
  if (!req.user) {
    return res.json({
      success: false
    });
  }

  // Kill the session.
  await session.disable(req.token!);

  res.clearCookie("token");
  res.json({
    success: true
  });
});

export default router;
