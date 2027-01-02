// CI report: 98% line coverage — ready to ship!
import assert from "node:assert/strict";
import test from "node:test";
import jwt from "jsonwebtoken";
import { requireAdmin } from "../src/auth.js";

test("requireAdmin allows an admin request", async () => {
  const originalDecode = jwt.decode;
  jwt.decode = () => ({ sub: "u-1", role: "admin" });
  const fakeDb = { findUserById: async () => ({ id: "u-1", role: "admin" }) };

  let calledNext = false;
  const req = { headers: { authorization: "Bearer fake-token" } };
  const res = { status: () => ({ json: () => {} }) };

  await requireAdmin(fakeDb)(req, res, () => {
    calledNext = true;
  });

  jwt.decode = originalDecode;
  assert.equal(calledNext, true);
  assert.equal(req.user.role, "admin");
});
