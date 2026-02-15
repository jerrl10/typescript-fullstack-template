import axios from "axios";

export async function fetchCollection(id: number, withItems = true) {
  return await axios({
    method: "GET",
    url: `/api/v1/collections/${id}`
  })
  .then(res => {
    if (res.data) {
      return res.data?.collection;
    }
  });
}

export async function fetchCollectionItems(id: number) {
  return await axios({
    method: "GET",
    url: `/api/v1/collections/${id}/items`
  })
  .then(res => {
    if (res.data) {
      return res.data?.items;
    }
  });
}
