import { Router } from "express";
import { users } from "@/repositories";

const router = Router();

router.get("/admin/users", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  res.json({
    users: await users.getAll()
  });
});

router.get("/admin/users/:id", async (req, res) => {
  if (!req.isAdmin()) {
    return res.error(401);
  }
  const id = Number(req.params.id);
  const user = !isNaN(id) ? await users.getById(id) : null;
  if (!user) {
    return res.error(404);
  }
  res.json(user);
});

export default router;
