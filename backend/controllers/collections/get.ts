import { Router } from "express";
import { collections } from "@/repositories";

const router = Router();

router.get("/collections", async (req, res) => {
  if (!req.user) {
    return res.error(401);
  }
  res.json({
    collections: await collections.getAll({
      userId: req.user.id
    })
  });
});

router.get("/collections/:id", async (req, res) => {
  const id = Number(req.params.id);
  const collection = !isNaN(id) ? await collections.getById(id) : null;
  if (!collection) {
    return res.error(404);
  }

  if (collection.userId != req.user?.id) {
    if (collection.type == "PRIVATE") {
      // Hide private collections unless they belong to user.
      return res.error(404);
    }
  }

  res.json({
    collection
  })
});

export default router;
