import { Router } from "express";
import { validate } from "@/middlewares";
import { auth } from "@/services";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "token": { type: "string" }
  },
  required: ["token"]
});

router.post("/login/token", schema, async (req, res) => {
  const token = req.body.token;
  const result = await auth.loginWithToken(token);

  if (!result) {
    return res.error(401);
  }

  res.cookie("token", result.token, {
    httpOnly: true,
    maxAge: 86400000
  });

  res.json({
    user: result.user
  });
});

export default router;
