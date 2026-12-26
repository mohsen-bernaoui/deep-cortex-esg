// Needs MongoDB: MONGO_URI, or mongodb://127.0.0.1:27017/cortex-test.
const test = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const cookieParser = require("cookie-parser");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

process.env.ACCESS_TOKEN_SECRET = "test-access";
process.env.REFRESH_TOKEN_SECRET = "test-refresh";
const routes = require("../routes");
const User = require("../models/User/User");
const Owner = require("../models/Company/Roles/Owner");

const id = () => new mongoose.Types.ObjectId();
const companyA = id();
const companyB = id();
const users = {};
const documentB = id();
let server;
let base;

async function account(name, role, companies = []) {
  const _id = id();
  await User.collection.insertOne({ _id, Email: `${name}@example.com`, Role: role, Active: true, Company: companies,
    Password: await bcrypt.hash("Sample-pass-1", 4) });
  const token = jwt.sign({ user: String(_id), active: true, role }, process.env.ACCESS_TOKEN_SECRET);
  users[name] = { id: String(_id), token };
  if (role === "owner") {
    for (const CompanyId of companies) {
      await Owner.collection.insertOne({ _id: id(), UserId: _id, CompanyId, CompanyEmail: `${name}@company.example.com`, Occupation: "Director", OwnerShip: true, Active: true, RemovalVotes: [] });
    }
  }
}

async function call(who, method, path, body, cookie) {
  const response = await fetch(base + path, {
    method,
    headers: {
      "content-type": "application/json",
      ...(who && { authorization: users[who].token }),
      ...(cookie && { cookie }),
    },
    body: body && JSON.stringify(body),
  });
  const text = await response.text();
  let data = text;
  try {
    data = JSON.parse(text);
  } catch {}
  return { status: response.status, data };
}

test.before(async () => {
  await mongoose.connect(process.env.MONGO_URI ?? "mongodb://127.0.0.1:27017/cortex-test");
  await mongoose.connection.dropDatabase();
  await account("root", "superadmin");
  await account("alice", "owner", [companyA]);
  await account("amir", "owner", [companyA]);
  await account("adam", "owner", [companyA]);
  await account("bob", "owner", [companyB]);
  await account("newcomer", "pending");
  await mongoose.connection.collection("companies").insertOne({ _id: companyA, Owners: [], Employees: [] });
  await mongoose.connection.collection("verificationdocuments").insertOne({ _id: documentB, CompanyId: companyB, Title: "B", Active: true });
  const app = express();
  app.use(express.json());
  app.use(cookieParser());
  app.use("/", routes);
  server = app.listen(0);
  base = `http://127.0.0.1:${server.address().port}`;
});

test.after(async () => {
  server.close();
  await mongoose.disconnect();
});

test("the super admin area is closed to everyone else", async () => {
  for (const who of ["newcomer", "alice"]) {
    assert.equal((await call(who, "GET", "/superadmin/user/users")).status, 403);
  }
  assert.equal((await call(null, "GET", "/superadmin/user/users")).status, 401);
  assert.equal((await call("root", "GET", "/superadmin/user/users")).status, 200);
});

test("nobody gets a token or a password change for another account", async () => {
  assert.equal((await call("newcomer", "GET", `/commen/validation/role/${users.root.id}`)).status, 403);
  await call("newcomer", "POST", "/commen/auth/changePassword",
    { id: users.root.id, oldPassword: "Sample-pass-1", newPassword: "Taken-over-1" });
  const root = await User.findById(users.root.id).select("+Password");
  assert.equal(await bcrypt.compare("Sample-pass-1", root.Password), true);
});

test("a new access token comes from the refresh cookie only", async () => {
  const expired = jwt.sign({ user: users.root.id, role: "superadmin", exp: 1 }, process.env.ACCESS_TOKEN_SECRET);
  assert.equal((await call(null, "POST", "/commen/auth/refreshToken", { accessToken: expired })).status, 401);
  const cookie = `RefreshToken=${jwt.sign({ userId: users.alice.id }, process.env.REFRESH_TOKEN_SECRET)}`;
  const renewed = await call(null, "POST", "/commen/auth/refreshToken", {}, cookie);
  assert.equal(jwt.decode(renewed.data.AccessToken).user, users.alice.id);
});

test("an owner only reaches their own company", async () => {
  assert.equal((await call("alice", "GET", `/owner/ownership/getOwnerList/${companyB}`)).status, 403);
  assert.equal((await call("alice", "GET", `/owner/ownership/getOwnerList/${companyA}`)).status, 200);
  const crossBody = { companyId: String(companyB), oldOwnerId: users.alice.id, newOwnerId: users.bob.id };
  assert.equal((await call("alice", "POST", "/owner/Ownership/transferOwnership", crossBody)).status, 403);
});

test("another company's document cannot be opened or changed by its id", async () => {
  const path = `/owner/CompanyDocument/document/${documentB}`;
  assert.equal((await call("alice", "GET", path)).status, 403);
  assert.equal((await call("alice", "PUT", `/owner/CompanyDocument/${documentB}`, { title: "mine now" })).status, 403);
  assert.equal((await call("bob", "GET", path)).status, 200);
});

test("nobody acts in another owner's name", async () => {
  const body = { companyId: String(companyA), leavingOwnerId: users.amir.id };
  assert.equal((await call("alice", "POST", "/owner/Ownership/requestOwnershipTransfer", body)).status, 403);
  assert.equal((await Owner.findOne({ UserId: users.amir.id })).OwnerShip, true);
});

test("removing an owner takes votes from more than half of them", async () => {
  const body = { companyId: String(companyA), ownerIdToRemove: users.adam.id,
    majorityVoteIds: [users.alice.id, users.amir.id, users.adam.id] };
  assert.equal((await call("alice", "POST", "/owner/Ownership/removeOwner", body)).status, 202);
  assert.equal((await call("alice", "POST", "/owner/Ownership/removeOwner", body)).status, 202);
  assert.equal((await Owner.findOne({ UserId: users.adam.id })).OwnerShip, true);
  const last = await call("amir", "POST", "/owner/Ownership/removeOwner", body);
  assert.equal(last.status, 200, JSON.stringify(last.data));
  assert.equal((await Owner.findOne({ UserId: users.adam.id })).OwnerShip, false);
});
