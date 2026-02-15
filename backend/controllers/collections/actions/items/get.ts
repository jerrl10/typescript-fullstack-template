import { Router } from "express";
import { collections, collectionItems } from "@/repositories";
import { dex } from "@/services";

const router = Router();

router.get("/collections/:id/items", async (req, res) => {
  const id = Number(req.params.id);
  const collection = !isNaN(id) ? await collections.getById(id) : null;
  if (!collection) {
    return res.error(404);
  }

  if (collection.userId != req.user?.id) {
    if (collection.type == "PRIVATE") {
      // Hide private collections unless they belong to current user.
      return res.error(404);
    }
  }

  const items = await collectionItems.getAll({
    collectionId: collection.id
  });

  let variants: any[] = [];

  if (items.length) {
    variants = await dex
      .getVariants(items.map(item => item.identifier))
      .then(res => res.data);
  }

  res.json({
    items: items.map(item => ({
      ...item,
      data: variants.find((variant: any) => variant.card_variant_id == item.identifier)
    }))
  });
});

export default router;
