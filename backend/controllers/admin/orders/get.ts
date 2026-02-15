import { Router } from "express";
import { orders } from "@/repositories";

const router = Router();

router.get("/admin/orders", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  res.json({
    orders: await orders.getAll()
  });
});

router.get("/admin/orders/:id", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  const id = Number(req.params.id);
  const order = !isNaN(id) ? await orders.getById(id) : null;
  if (!order) {
    return res.error(404);
  }
  res.json(order);
});

export default router;
