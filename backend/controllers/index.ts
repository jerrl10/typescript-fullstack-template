import { Router } from "express";
import { globSync } from "fast-glob";
import path from "path";

const router = Router();
const files = globSync("**/*.{ts,js}", {
  cwd: __dirname,
  ignore: ["index.*"]
});

const basePath = "/api/v1";

for (const file of files) {
  router.use(basePath, require(path.join(__dirname, file)).default);
}

// Error fallback for requests that do
// not match any endpoint.
router.all([basePath, `${basePath}/{*_}`], (req, res) => {
  res.error(404);
});

export const controllers = () => {
  return router;
};
