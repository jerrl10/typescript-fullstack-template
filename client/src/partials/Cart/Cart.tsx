import { useLocation } from "preact-iso";
import { useState } from "preact/hooks";
import { useBrowserFocus } from "@/hooks";
import { getCartItemCount, syncCart } from "@/actions";
import { Drawer, Icon, Button } from "@/components";
import { useStore } from "@/store";
import "./Cart.css";

export const Cart = () => {
  const { route } = useLocation();
  const { cart } = useStore();
  const [open, setOpen] = useState(false);

  useBrowserFocus(() => {
    // Refresh cart from localStorage when
    // browser is focused.
    syncCart();
  });

  return (
    <div id="cart">
      <Drawer open={open} onClose={() => setOpen(false)}>
        <div class="cart-drawer">
          <header class="cart-drawer-header">
            <div class="cart-drawer-title">
              <h3>Your cart ({getCartItemCount()} items)</h3>
            </div>
            <button class="cart-drawer-close" onClick={() => setOpen(false)}>
              <Icon.Cancel size={24} stroke={.5}/>
            </button>
          </header>
          <div class="cart-drawer-content">
            <p>Lorem ipsum dolor sit amet...</p>
          </div>
          <footer class="cart-drawer-footer">
            <div class="summary">
              <div class="summary-item">
                <div class="key">Products:</div>
                <div class="value">298,00 SEK</div>
              </div>
              <div class="summary-item">
                <div class="key">Shipping:</div>
                <div class="value">66,00 SEK</div>
              </div>
              <div class="summary-item">
                <div class="key">Total cost:</div>
                <div class="value">364,00 SEK</div>
              </div>
            </div>
            <Button onClick={() => {
              route("/store/checkout");
              setOpen(false);
            }}>
              Gå till checkout
            </Button>
          </footer>
        </div>
      </Drawer>
      <Button onClick={() => setOpen(!open)}>
        <Icon.Cart/>
        {getCartItemCount()}
      </Button>
    </div>
  );
}
