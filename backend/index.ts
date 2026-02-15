console.time("init");

import express, { ErrorRequestHandler } from "express";
import profile from "response-time";
import cookies from "cookie-parser";
import path from "path";
import http from "http";
import * as db from "./data/db";
import * as ws from "./ws";
import { auth, error } from "./middlewares";
import { controllers } from "./controllers";
import config from "./config";

let server: http.Server;

(async () => {
  await db.connect();
  if (process.send) {
    // Tell pm2 that the server is ready to accept requests.
    process.send?.("ready");
  }
  console.log("");
  console.log("Ready.");
})();

const app = express();

app.set("trust proxy", true);
app.disable("etag");
app.disable("x-powered-by");

app.get("/favicon.ico", (req, res) => {
  res.sendStatus(204);
});

app.use(express.urlencoded());
app.use(express.json());

app.use(((err, req, res, next) => {
  if (err instanceof SyntaxError) {
    res.status(400).json({
      errors: ["invalid json"]
    });
    return;
  }
  next();
}) as ErrorRequestHandler);

const publicPath = path.join(process.cwd(), "public");

app.use(profile());
app.use(cookies());
app.use(auth());
app.use(error());
app.use(controllers());
app.use(express.static(publicPath));

app.get("{*_}", async (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

app.use(((error, req, res, next) => {
  console.error(error);
  res.error(500);
}) as ErrorRequestHandler);

server = app.listen(config.PORT, () => {
  console.log("");
  console.log("Listening to port " + config.PORT);
  console.log("Ctrl-c to stop");
  console.log("");
});

ws.use(server);

process.on("SIGINT", () => {
  server.close(async () => {
    await db.close().then(() => process.exit(0));
  });
});

console.timeEnd("init");
