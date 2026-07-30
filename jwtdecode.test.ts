import { decodePayload } from "./jwtdecode.ts";
import { test } from "node:test";
import assert from "node:assert/strict";
test("decode", () => {
  const payload = Buffer.from(JSON.stringify({ sub: "42" })).toString("base64url");
  assert.deepEqual(decodePayload("h." + payload + ".s"), { sub: "42" });
});
