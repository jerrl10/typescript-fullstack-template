import { Router } from "express";
import { validate } from "@/middlewares";

const router = Router();

const schema = validate({
  type: "object",
  properties: {},
  required: []
});

router.post("/admin/products/categories", schema, (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  res.json(null);
});

export default router;
