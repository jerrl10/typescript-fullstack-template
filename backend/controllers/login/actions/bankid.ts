import { Router } from "express";
import { validate } from "@/middlewares";
import { auth } from "@/services";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "orderRef": { type: "string" }
  },
  required: ["orderRef"]
});

router.post("/login/bankid", schema, async (req, res) => {
  const orderRef = req.body.orderRef;
  const result = await auth.loginWithBankId(orderRef);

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
