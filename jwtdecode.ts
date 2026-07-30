/** Decode a JWT payload for inspection. NO signature verification. Zero dependencies. */
export function decodePayload(token: string): unknown {
  const parts = token.split(".");
  if (parts.length !== 3) throw new Error("not a JWT");
  const b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
  const json = Buffer.from(b64, "base64").toString("utf8");
  return JSON.parse(json);
}
