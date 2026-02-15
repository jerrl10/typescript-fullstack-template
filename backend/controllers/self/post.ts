import { Router } from "express";
import { validate } from "@/middlewares";
import { users } from "@/repositories";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "onboarding": { type: "boolean" }
  },
  required: ["onboarding"]
});

router.post("/self", schema, async (req, res) => {
  if (!req.user) {
    return res.error(401);
  }

  const user = await users.update({
    id: req.user.id,
    ...req.body
  });

  res.json({
    user
  });
});

export default router;
