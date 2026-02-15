import { Router } from "express";
import { validate } from "@/middlewares";
import { isCollectionLimitReached } from "@/services/collection";
import { collections } from "@/repositories";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "id": { type: "number" },
    "title": { type: "string" },
    "description": { type: ["null", "string"], maxLength: 2048 },
    "type": {
      type: "string",
      enum: ["PUBLIC", "PRIVATE"]
    }
  },
  required: ["title"]
});

router.post("/collections", schema, async (req, res) => {
  if (!req.user) {
    return res.error(401);
  }

  const isCreate = req.body.id == null;
  const isUpdate = req.body.id != null;

  if (isCreate) {
    if (await isCollectionLimitReached(req.user.id)) {
      return res.error(403, "Maximum number of collections reached.");
    }
  }

  if (isUpdate) {
    if ((await collections.getById(req.body.id)).userId != req.user.id) {
      return res.error(404);
    }
  }

  let collection: any = null;

  try {
    collection = isCreate
      ? await collections.insert({ ...req.body, userId: req.user.id })
      : await collections.update({ ...req.body });
  } catch (e) {
    console.error(e);
    return res.error(500);
  }

  res.json({
    collection
  });
});

export default router;
