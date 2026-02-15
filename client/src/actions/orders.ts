import axios from "axios";
import { store } from "@/store";

export function findOrderById(id: number) {
  return store.orders.value.find(item => item.id == id);
}

export async function fetchOrders() {
  return await axios({
    method: "GET",
    url: "/api/v1/orders"
  })
  .then(res => {
    if (res.data?.orders) {
      store.orders.value = res.data.orders;
    }
    return res.data;
  });
}
