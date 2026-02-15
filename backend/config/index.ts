import "dotenv/config";
import env from "env-var";

const config = {
  PORT: env.get("PORT").required().asPortNumber(),
  DB_HOST: env.get("DB_HOST").required().asString(),
  DB_PORT: env.get("DB_PORT").required().asPortNumber(),
  DB_USER: env.get("DB_USER").required().asString(),
  DB_PASSWORD: env.get("DB_PASSWORD").required().asString(),
  DB_NAME: env.get("DB_NAME").required().asString(),
  RESEND_API_KEY: env.get("RESEND_API_KEY").required().asString(),
  BANKID_PFX: env.get("BANKID_PFX").required().asString(),
  BANKID_PEM: env.get("BANKID_PEM").required().asString(),
  BANKID_PASSPHRASE: env.get("BANKID_PASSPHRASE").required().asString(),
  DEX_API_URL: env.get("DEX_API_URL").required().asString(),
  DEX_API_KEY: env.get("DEX_API_KEY").required().asString(),
} as const;

export default config;
