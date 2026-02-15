import axios from "axios";
import { store } from "@/store";

interface OrderProduct {
  productId: number;
  qty: number;
}

export function saveCheckout() {
  localStorage.setItem("checkout", JSON.stringify(store.checkout.value));
}

export function syncCheckout() {
  // Load from localStorage, if checkout order exists.
  if (localStorage.getItem("checkout")) {
    store.checkout.value = JSON.parse(localStorage.getItem("checkout")!);
  }
}

syncCheckout();

export async function createOrder(products: OrderProduct[]) {
  return await axios({
    method: "POST",
    url: "/api/v1/orders",
    data: {
      name: "name!",
      email: "email!",
      phone: "phone!",
      address: "address!",
      postalCode: "postalCode!",
      city: "city!",
      products
    }
  })
  .then(res => {
    const order = res.data?.order;
    if (order) {
      store.checkout.value = {
        order: order
      };
      saveCheckout();
    }
    return res.data;
  });
}

export function clearCheckout() {
  store.checkout.value = {
    order: null
  };
  localStorage.removeItem("checkout");
}
