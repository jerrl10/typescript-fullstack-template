import { Router } from "express";
import { products } from "@/repositories";

const router = Router();

router.get("/admin/products", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  res.json({
    products: await products.getAll()
  });
});

export default router;
