import _ from "lodash";
import { Router } from "express";
import { orderItems, orders, products } from "@/repositories";
import { validate } from "@/middlewares";

const router = Router();

const schema = validate({
  type: "object",
  properties: {
    "name":       { type: "string", maxLength: 64 },
    "email":      { type: "string", maxLength: 64 },
    "phone":      { type: "string", maxLength: 64 },
    "address":    { type: "string", maxLength: 64 },
    "postalCode": { type: "string", maxLength: 64 },
    "city":       { type: "string", maxLength: 64 },
    "products": {
      type: "array",
      minItems: 1,
      items: {
        type: "object",
        properties: {
          "productId": { type: "number" },
          "qty": { type: "number" }
        },
        required: ["productId", "qty"]
      }
    },
  },
  required: ["products", "name", "email", "address", "postalCode", "city"]
});

router.post("/orders", schema, async (req, res) => {
  await new Promise(res => {
    // Delay it for an extra second.
    setTimeout(res, 1000);
  });

  const storeProducts = await products.getAll();
  const items = [];

  for (const { productId, qty } of req.body.products) {
    const product = storeProducts.find(item => item.id == productId);
    if (!product) {
      return res.error(400);
    }
    items.push({
      ..._.pick(product, [
        "sku",
        "name",
        "price",
        "regularPrice",
        "vatRate"
      ]),
      qty,
      productId
    });
  }

  let order = await orders.insert({
    ..._.pick(req.body, [
      "name",
      "email",
      "phone",
      "address",
      "postalCode",
      "city",
      "country"
    ]),
    userId: req.user?.id
  });

  try {
    for (const item of items) {
      await orderItems.insert({
        ...item,
        orderId: order.id
      });
    }
  } catch {
    await orders.update({
      id: order.id,
      orderStatus: "ERROR"
    });
    return res.error(500);
  }

  order = await orders.getById(order.id);

  res.json({
    order
  });
});

export default router;
