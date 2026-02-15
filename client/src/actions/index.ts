import { store } from "../store";
import { fetchSelf } from "./self";

export * from "./auctions";
export * from "./bankid";
export * from "./cart";
export * from "./checkout";
export * from "./collections";
export * from "./login";
export * from "./productCategories";
export * from "./products";
export * from "./profile";
export * from "./register";
export * from "./self";
export * from "./version";

export async function init() {
  await fetchSelf();
  store.init.value = true;
}
