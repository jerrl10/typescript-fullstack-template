import { Router } from "express";
import { collections, collectionItems } from "@/repositories";

const router = Router();

router.delete("/collections/:id/items/:itemId", async (req, res) => {
  if (!req.user) {
    return res.error(401);
  }

  const id = Number(req.params.id);
  const itemId = Number(req.params.itemId);

  const [collection, item] = await Promise.all([
    !isNaN(id) ? collections.getById(id) : null,
    !isNaN(itemId) ? collectionItems.getById(itemId) : null
  ]);

  if (!collection || !item) {
    return res.error(404);
  }
  if (collection.userId != req.user.id) {
    return res.error(401);
  }

  res.json({
    success: await collectionItems.removeById(itemId)
  });
});

export default router;
