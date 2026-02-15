import { Router } from "express";
import { productCategories } from "@/repositories";

const router = Router();

router.get("/admin/products/categories", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  res.json({
    categories: await productCategories.getAll()
  });
});

router.get("/admin/products/categories/:id", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  const id = Number(req.params.id);
  const category = !isNaN(id) ? await productCategories.getById(id) : null;
  if (!category) {
    return res.error(404);
  }
  res.json(category);
});

export default router;
