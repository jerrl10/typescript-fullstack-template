import _ from "lodash";
import axios from "axios";
import { store } from "@/store";

export async function fetchSelf() {
  return await axios({
    method: "GET",
    url: "/api/v1/self"
  })
  .then(res => {
    if (res.data?.user) {
      store.self.value = res.data.user;
      store.self.value.hasClaim = (key: string) => {
        return _.isArray(store.self.value?.claims) && store.self.value.claims.includes(key);
      };
      return store.self.value;
    }
    return res.data;
  });
}
