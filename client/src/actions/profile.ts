import axios from "axios";

export async function fetchProfile(name: string) {
  return await axios({
    method: "GET",
    url: `/api/v1/profile/${name}`
  })
  .then(res => {
    if (res.data) {
      return res.data;
    }
  });
}
