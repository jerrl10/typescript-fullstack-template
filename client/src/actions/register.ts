import axios from "axios";

export async function register(email: string, password: string) {
  return await axios({
    method: "POST",
    url: "/api/v1/register",
    data: {
      email,
      password
    }
  })
  .then(res => {
    return res.data;
  });
}
