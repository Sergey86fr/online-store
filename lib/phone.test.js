import test from "node:test";
import { digitsOnly } from "./phone.ts";
import { strictEqual } from "node:assert";

test("убирает из номера всё, кроме цифр", () => {
  const phone = "+7 (900) 123-45-67";

  const result = digitsOnly(phone);

  strictEqual(result, "79001234567");
});