export function tryParseJson(input: string) {
  try {
    const output = JSON.parse(input);
    if (output && typeof output === "object") {
      return output;
    }
  } catch {}
}
