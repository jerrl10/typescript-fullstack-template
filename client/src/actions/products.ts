import axios from "axios";
import { store } from "@/store";

export function findProductById(id: number) {
  return store.products.value.find(item => item.id == id);
}

export async function fetchProducts() {
  return await axios({
    method: "GET",
    url: "/api/v1/products"
  })
  .then(res => {
    if (res.data?.products) {
      store.products.value = res.data.products;
    }
    return res.data;
  });
}
