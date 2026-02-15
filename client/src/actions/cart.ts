import _ from "lodash";
import { store } from "@/store";

interface CartItem {
  productId: number;
  qty: number;
}

export function saveCart() {
  localStorage.setItem("cart", JSON.stringify(store.cart.value));
}

export function syncCart() {
  // Load from localStorage, if cart exists.
  if (localStorage.getItem("cart")) {
    store.cart.value = JSON.parse(localStorage.getItem("cart")!);
  }
}

syncCart();

export function addToCart({ productId, qty }: CartItem) {
  const find = findItemInCart(productId);
  if (find != null) {
    changeCartItemQty({
      productId,
      qty: find.qty + qty
    });
  } else {
    store.cart.value = {
      ...store.cart.value,
      items: [...store.cart.value.items, {
        productId,
        qty
      }]
    };
    saveCart();
  }
}

export function productExistsInCart(productId: number) {
  return findItemInCart(productId) != null;
}

export function findItemInCart(productId: number) {
  const cart = store.cart.value;
  const find = cart.items.find(item => item.productId == productId);
  return find;
}

export function changeCartItemQty({ productId, qty }: CartItem) {
  const find = findItemInCart(productId);
  if (find != null) {
    if (qty != 0) {
      store.cart.value = {
        ...store.cart.value,
        items: store.cart.value.items.map(item => item.productId == productId ? { productId, qty } : item)
      };
    } else {
      removeFromCart(productId);
    }
    saveCart();
  }
}

export function incCartItemQty(productId: number) {
  const find = findItemInCart(productId);
  if (find != null) {
    changeCartItemQty({
      productId,
      qty: find.qty + 1
    });
  }
}

export function decCartItemQty(productId: number) {
  const find = findItemInCart(productId);
  if (find != null) {
    changeCartItemQty({
      productId,
      qty: find.qty - 1
    });
  }
}

export function removeFromCart(productId: number) {
  const cart = store.cart.value;
  store.cart.value = {
    ...cart,
    items: cart.items.filter(item => item.productId != productId)
  }
  saveCart();
}

export function clearCart() {
  store.cart.value = {
    items: []
  };
  localStorage.removeItem("cart");
}

export function getCartItemCount(productId?: number) {
  return _.sumBy(productId != null
    ? store.cart.value.items.filter(item => item.productId == productId)
    : store.cart.value.items, "qty");
}

