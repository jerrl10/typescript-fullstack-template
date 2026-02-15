import { signal } from "@preact/signals";

const store = {
  init: signal<boolean>(false),
  auctions: signal<any>([]),
  bankid: signal<boolean>(false),
  cart: signal<any>({
    items: []
  }),
  checkout: signal<any>({
    order: null
  }),
  orders: signal<any>([]),
  productCategories: signal<any>([]),
  products: signal<any>([]),
  self: signal<any>(),
  version: signal<string>()
};

// Map signal types to their underlying values.
type StoreProxy = {
  [K in keyof typeof store]: (typeof store)[K]["value"]
}

const storeProxy = new Proxy<any>(store, {
  get(target, prop) {
    return target[prop as keyof typeof store].value;
  }
}) as StoreProxy;

export const useStore = () => storeProxy;

export {
  store
};
