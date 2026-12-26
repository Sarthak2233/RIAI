test("logs in with valid email and password", async () => {
  const res = await request(app).post("/login").send({ email: "a@b.com", password: "valid-password" });
  expect(res.status).toBe(200);
  expect(res.body.ok).toBe(true);
});
