import axios from "axios";
import { store } from "@/store";

export async function fetchProductCategories() {
  return await axios({
    method: "GET",
    url: "/api/v1/products/categories"
  })
  .then(res => {
    if (res.data?.categories) {
      store.productCategories.value = res.data.categories;
    }
    return res.data;
  });
}
