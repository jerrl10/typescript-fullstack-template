import { Router } from "express";
import { collections } from "@/repositories";

const router = Router();

router.delete("/collections/:id", async (req, res) => {
  if (!req.user) {
    return res.error(401);
  }

  const id = Number(req.params.id);
  const collection = await collections.getById(id);

  if (!collection) {
    return res.error(404);
  }
  if (collection.userId != req.user.id) {
    return res.error(401);
  }

  res.json({
    success: await collections.removeById(id)
  });
});

export default router;
