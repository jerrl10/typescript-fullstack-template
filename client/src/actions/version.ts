import { store } from "@/store";

export function setVersion(version) {
  if (store.version.value && store.version.value != version) {
    // Handle when version has changed.
    // Force update?
  }
  store.version.value = version;
}
