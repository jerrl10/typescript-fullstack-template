import { Router } from "express";
import { validate } from "@/middlewares";
import { auth } from "@/services";
import { logins } from "@/repositories";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "email":    { type: "string" },
    "password": { type: "string" }
  },
  required: ["email", "password"]
});

router.post("/login", schema, async (req, res) => {
  const result = await auth.login(
    req.body.email,
    req.body.password);

  await logins.insert({
    success: result
      ? true
      : false,
    textInput: req.body.email,
    ip: req.ip,
    userAgent: req.headers["user-agent"],
    userId: result?.user.id
  });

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
