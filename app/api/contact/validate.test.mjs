// node app/api/contact/validate.test.mjs
import assert from "node:assert/strict";
import { validate } from "./validate.js";

const good = { name: "Asha", email: "asha@example.com", message: "We would like to co-produce a feature." };

assert.equal(validate(good).ok, true);
assert.deepEqual(validate(good).data, good);
assert.equal(validate({ ...good, name: " Asha " }).data.name, "Asha");

assert.deepEqual(Object.keys(validate({}).errors).sort(), ["email", "message", "name"]);
assert.ok(validate({ ...good, email: "asha@example" }).errors.email);
assert.ok(validate({ ...good, email: "asha example.com" }).errors.email);
assert.ok(validate({ ...good, name: "A" }).errors.name);
assert.ok(validate({ ...good, message: "too short" }).errors.message);
assert.ok(validate({ ...good, message: "x".repeat(5001) }).errors.message);
assert.equal(validate(null).ok, false);

console.log("validate: ok");
