import { Router } from "express";
import { products } from "@/repositories";

const router = Router();

router.get("/products", async (req, res) => {
  res.json({
    products: await products.getAll()
  });
});

router.param("id", (req, res, next, value) => {
  if (isNaN(value)) {
    // Continue to "/products/categories".
    return next("route");
  };
  next();
});

router.get("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  const product = !isNaN(id) ? await products.getById(id) : null;
  if (!product) {
    return res.error(404);
  }
  res.json(product);
});

export default router;
