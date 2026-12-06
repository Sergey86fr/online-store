import test from "node:test";
import { digitsOnly } from "./phone.ts";
import { strictEqual } from "node:assert";

test("убирает из номера всё, кроме цифр", () => {
  const phone = "+7 (900) 123-45-67";

  const result = digitsOnly(phone);

  strictEqual(result, "79001234567");
});


test("возвращает пустую строку, если во входе нет цифр", () => {
  const phone = "нет номера";

  const result = digitsOnly(phone);

  strictEqual(result, "");
});


test("сохраняет строку, состоящую только из цифр", () => {
  const phone = "79001234567";

  const result = digitsOnly(phone);

  strictEqual(result, "79001234567");
});