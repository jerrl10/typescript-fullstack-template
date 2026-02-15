import axios from "axios";

export async function login(email: string, password: string) {
  return await axios({
    method: "POST",
    url: "/api/v1/login",
    data: {
      email,
      password
    }
  })
  .then(res => {
    if (res.data?.user) {
      return new Promise(() => location.reload());
    }
    return res.data;
  });
}

export async function loginWithBankId(orderRef: string) {
  return await axios({
    method: "POST",
    url: "/api/v1/login/bankid",
    data: {
      orderRef
    }
  })
  .then(res => {
    if (res.data?.user) {
      return new Promise(() => location.reload());
    }
    return res.data;
  });
}

export async function logout() {
  return await axios({
    method: "POST",
    url: "/api/v1/logout"
  })
  .then(() => {
    location.reload();
  });
}
