import { customAlphabet }  from "nanoid";

function createToken(length = 32) {
  return customAlphabet("0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", length)();
}

export const getBrowserInstanceId = () => {
  let identifier = localStorage.getItem("identifier");
  if (!identifier) {
    identifier = createToken();
    localStorage.setItem("identifier", identifier);
  }
  return identifier;
}
