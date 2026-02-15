import axios from "axios";
import config from "@/config";

const {
  DEX_API_URL,
  DEX_API_KEY
} = config;

const _axios = axios.create({
  baseURL: DEX_API_URL,
  headers: {
    "X-Api-Key": DEX_API_KEY
  }
});

export async function search(text: string, limit = 20) {
  return await _axios({
    method: "POST",
    url: "/v1/search",
    params: {
      query: text,
      limit
    }
  })
  .then(res => {
    return res.data;
  });
}

export async function prices(variants: string[], dates?: { from: string, to: string }, currency = "SEK") {
  return await _axios({
    method: "POST",
    url: "/v1/prices",
    data: {
      variant_ids: variants,
      dates,
      currency
    }
  })
  .then(res => {
    return res.data;
  });
}

export async function getCard(id: string) {
  return await getCards([id]).then(res => res.results?.[0] ?? null);
}

export async function getCards(card_ids: string[], limit = 20) {
  return await _axios({
    method: "POST",
    url: "/v1/cards",
    data: {
      card_ids,
      limit
    }
  })
  .then(res => {
    return res.data;
  });
}

export async function getVariant(id: string) {
  return await getVariants([id]).then(res => res.results?.[0] ?? null);
}

export async function getVariants(variant_ids: string[], limit = 20) {
  return await _axios({
    method: "POST",
    url: "/v1/cards/variants",
    data: {
      variant_ids,
      limit
    }
  })
  .then(res => {
    return res.data;
  });
}

export async function getModels() {
  return await _axios({
    method: "GET",
    url: "/v1/models",
    responseType: "stream",
    timeout: 30000
  });
}

export async function getModel(modelFileName: string) {
  return await _axios({
    method: "GET",
    url: `/v1/models/${modelFileName}`,
    responseType: "stream",
    timeout: 30000
  });
}
