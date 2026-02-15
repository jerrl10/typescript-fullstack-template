import { Router } from "express";
import { validate } from "@/middlewares";
import { bankid } from "@/services";
import * as repositories from "@/repositories";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "orderRef": { type: "string" }
  },
  required: []
}, true);

router.post("/bankid", schema, async (req, res) => {
  const result = req.body?.orderRef
    ? await bankid.collect(req.body.orderRef)
    : await bankid.auth(req.ip);

  if (result.user) {
    const user = await repositories.users.getBy("ssn", result.user.ssn);
    if (!user) {
      return res.error(401);
    }
    await repositories.bankid.insert({
      token: result.orderRef,
      ssn: result.user.ssn,
      name: result.user.name,
      ip: result.device!.ip,
      userId: user?.id
    });
  }

  res.json({
    ...result
  });
});

export default router;
