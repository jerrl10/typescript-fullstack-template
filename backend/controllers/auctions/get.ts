import { Router } from "express";
import { auctions } from "@/repositories";

const router = Router();

router.get("/auctions", async (req, res) => {
  res.json({
    auctions: await auctions.getAll()
  });
});

router.get("/auctions/:id", async (req, res) => {
  const id = Number(req.params.id);
  const auction = !isNaN(id) ? await auctions.getById(id) : null;
  if (!auction) {
    return res.error(404);
  }
  res.json(auction);
});

export default router;
