import { Router } from "express";
import { validate } from "@/middlewares";
import { collections, collectionItems } from "@/repositories";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "id": { type: "number" },
    "identifier": { type: "string" },
    "qty": { type: "number", minimum: 1, maximum: 1000 }
  },
  required: ["identifier", "qty"]
});

router.post("/collections/:id/items", schema, async (req, res) => {
  if (!req.user) {
    return res.error(401);
  }

  const id = Number(req.params.id);
  const collection = !isNaN(id) ? await collections.getById(id) : null;
  if (!collection) {
    return res.error(404);
  }

  // Only let the users interact with
  // their own collections.
  if (collection.userId != req.user.id) {
    return res.error(401);
  }

  const isCreate = req.body.id == null;
  const isUpdate = req.body.id != null;

  if (isUpdate) {
    if (!await collectionItems.getById(req.body.id)) {
      return res.error(404);
    }
  }

  let item: any = null;

  try {
    item = isCreate
      ? await collectionItems.insert({ ...req.body, collectionId: collection.id })
      : await collectionItems.update({ ...req.body });
  } catch (e) {
    console.error(e);
    return res.error(500);
  }

  res.json({
    item
  });
});

export default router;
