import { dex } from "@/services";
import { Router } from "express";

const router = Router();

router.get("/assets/embeddings", async (req, res) => {
  let upstream: any;

  try {
    upstream = await dex.getModels();

    res.status(upstream.status);

    if (upstream.headers["content-type"]) {
      res.setHeader("content-type", upstream.headers["content-type"]);
    }
    if (upstream.headers["content-length"]) {
      res.setHeader("content-length", upstream.headers["content-length"]);
    }

    req.on("close", () => {
      upstream?.data?.destroy();
    });

    upstream.data.pipe(res);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).end();
    } else {
      res.status(502).json({ error: "Upstream fetch failed" });
    }
  }
});

router.get("/assets/embeddings/:fileName", async (req, res) => {
  let upstream : any;

  try {
    upstream = await dex.getModel(req.params.fileName);

    res.status(upstream.status);

    if (upstream.headers["content-type"]) {
      res.setHeader("content-type", upstream.headers["content-type"]);
    }
    if (upstream.headers["content-length"]) {
      res.setHeader("content-length", upstream.headers["content-length"]);
    }

    req.on("close", () => {
      upstream?.data?.destroy();
    });

    upstream.data.pipe(res);
  } catch (error: any) {
    if (error.response) {
      res.status(error.response.status).end();
    } else {
      res.status(502).json({ error: "Upstream fetch failed" });
    }
  }
});

export default router;
