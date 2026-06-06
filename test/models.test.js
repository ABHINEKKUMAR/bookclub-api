const test = require("node:test");
const assert = require("node:assert/strict");
const User = require("../src/models/User");
const Loan = require("../src/models/Loan");

test("new accounts default to reader role", () => {
  const user = new User({ name: "Reader", email: "reader@example.com", password: "hashed-password" });
  assert.equal(user.role, "reader");
  assert.equal(user.status, "Active");
});

test("loan defaults to a reservation", () => {
  const loan = new Loan({ user: "507f1f77bcf86cd799439011", book: "507f191e810c19729de860ea" });
  assert.equal(loan.status, "Reserved");
  assert.equal(loan.renewals, 0);
});
