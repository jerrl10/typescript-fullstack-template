import { useState } from "preact/hooks";
import { useLayoutEffect, useMemo } from "preact/hooks";
import { useLocation } from "preact-iso";
import { findProductById, fetchProducts, createOrder, clearCart } from "@/actions";
import { Button, Shake } from "@/components";
import { useStore } from "@/store";
import { Layout } from "@/partials";
import "./Checkout.css";

export const Checkout = () => {
  const { route } = useLocation();
  const { cart, products } = useStore();
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);

  useLayoutEffect(() => {
    (async () => {
      await Promise.all([
        fetchProducts()
      ]);
    })();
  }, []);

  const handleCreateOrder = async () => {
    try {
      setLoading(true);
      await createOrder(cart.items)
        .then(() => {
          route("/store/checkout/success");
          clearCart();
        })
        .catch(() => setShake(true));
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = useMemo(() => {
    let items: any[] = [];
    for (const item of cart.items) {
      const product = findProductById(item.productId);
      if (product) {
        items.push({
          ...product,
          qty: item.qty
        });
      }
    }
    return items;
  }, [cart, products]);

  return (
    <Layout>
      <div id="checkout">
        <div class="container">
          <div class="row">
            <div class="col-sm-6">
              <pre>{JSON.stringify(filteredProducts, null, 2)}</pre>
            </div>
            <div class="col-sm-6"></div>
          </div>
        </div>
        <p>Checkout</p>
        <Shake shake={shake} onShake={() => setShake(false)}>
          <Button onClick={handleCreateOrder} loading={loading}>
            <span>Send order</span>
            <span>Sending...</span>
          </Button>
        </Shake>
      </div>
    </Layout>
  );
}
