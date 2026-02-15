import axios from "axios";
import { store } from "@/store";

export async function fetchAuctions() {
  return await axios({
    method: "GET",
    url: "/api/v1/auctions"
  })
  .then(res => {
    if (res.data?.auctions) {
      store.auctions.value = res.data.auctions;
    }
    return res.data;
  });
}

export async function createAuction({ title }: { title: string }) {
  return await axios({
    method: "POST",
    url: "/api/v1/auctions/create",
    data: { title }
  });
}
