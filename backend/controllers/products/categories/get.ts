import { Router } from "express";
import { productCategories } from "@/repositories";

const router = Router();

router.get("/products/categories", async (req, res) => {
  res.json({
    categories: await productCategories.getAll()
  });
});

export default router;
