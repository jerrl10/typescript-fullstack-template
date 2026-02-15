import { RequestHandler } from "express";
import Ajv, { ErrorObject } from "ajv";
import addKeywords from "ajv-keywords";

const ajv = new Ajv({
  allErrors: true
});

addKeywords(ajv, ["transform"]);

function formatErrors(errors: ErrorObject[]) {
  return errors.map(error =>
    `${(error.instancePath || "body")
      .replace(/\//g, ".")
      .replace(/^\./, "")} ${error.message}`.trim());
}

export const validate = <T = any>(schema: any, allowEmpty = false): RequestHandler<any, any, T> => {
  if (schema.properties) {
    // Apply trim to all strings.
    Object.values(schema.properties).forEach((prop: any) => {
      if (prop.type == "string") {
        prop.minLength = prop.minLength ?? 1;
        prop.transform = [...(prop.transform ?? []), "trim"];
      }
    });
  }
  const validator = ajv.compile(schema);
  return (req, res, next) => {
    if (!req.body && allowEmpty) {
      return next();
    }
    if (!validator(req.body)) {
      return res.status(400).json({
        errors: formatErrors(validator.errors || [])
      });
    }
    next();
  };
}
