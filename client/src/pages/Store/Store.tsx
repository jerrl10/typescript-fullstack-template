import { useLayoutEffect, useState } from "preact/hooks";
import { Layout } from "@/partials";
import { addToCart, removeFromCart, fetchProductCategories, fetchProducts, productExistsInCart, getCartItemCount } from "@/actions";
import { Icon } from "@/components";
import { formatCurrency } from "@/helpers";
import { useStore } from "@/store";
import "./Store.css";

export const Store = () => {
  const [init, setInit] = useState(false);
  const { products } = useStore();

  useLayoutEffect(() => {
    (async () => {
      await Promise.all([
        fetchProducts(),
        fetchProductCategories()
      ]);
      setInit(true);
    })();
  }, []);

  return (
    <Layout>
      <div id="store">
        <div class="container">
          <div class="products">
            {!!products.length && (
              <div class="row">
                {products.map(product => (
                  <div class="col-sm-3">
                    <div class={"product" + (productExistsInCart(product.id) ? " has-qty": "")}>
                      <div class="product-image">
                        <div class="product-cart-count">
                          In cart
                        </div>
                        <div class="product-cart-actions">
                          <div class="add-to-cart">
                            <button class="cart-action" onClick={() => addToCart({ productId: product.id, qty: 1 })}>
                              Add to cart
                            </button>
                          </div>
                          <div class="change-qty">
                            <button class="cart-action" onClick={() => removeFromCart(product.id)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                      <footer class="product-footer">
                        <div class="product-category">Booster packs</div>
                        <div class="product-name">{product.name}</div>
                        <div class="product-description"></div>
                        <div class="product-price">{formatCurrency(product.price)}</div>
                      </footer>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {init && !products.length && (
              <div class="empty">
                <h2>No products yet.</h2>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
