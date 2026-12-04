"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const FinanceCore = require("../finance-core.js");

test("getMonthKey accepts a real ISO date and rejects invalid dates", () => {
  assert.equal(FinanceCore.getMonthKey("2026-12-04"), "2026-12");
  assert.equal(FinanceCore.getMonthKey("2026-02-29"), "");
  assert.equal(FinanceCore.getMonthKey("04/12/2026"), "");
});

test("calculateMonthlyTotals sums only valid income and expense entries in the selected month", () => {
  const transactions = [
    { type: "income", amount: 100, date: "2026-12-01" },
    { type: "expense", amount: 25, date: "2026-12-02" },
    { type: "income", amount: 200, date: "2026-11-30" },
    { type: "transfer", amount: 500, date: "2026-12-03" }
  ];

  assert.deepEqual(FinanceCore.calculateMonthlyTotals(transactions, "2026-12"), {
    income: 100,
    expense: 25
  });
});

test("validateAmount accepts positive safe integer VND values only", () => {
  assert.equal(FinanceCore.validateAmount(1), true);
  assert.equal(FinanceCore.validateAmount(0), false);
  assert.equal(FinanceCore.validateAmount(-1), false);
  assert.equal(FinanceCore.validateAmount(1.5), false);
  assert.equal(FinanceCore.validateAmount(Number.MAX_SAFE_INTEGER + 1), false);
});

test("validateTransaction requires the supported type, text fields, amount, and real date", () => {
  const transaction = {
    type: "expense",
    category: "Vận hành",
    description: "Thanh toán tiền thuê văn phòng",
    partner: "Alpha Tower",
    amount: 10_000,
    date: "2026-12-04"
  };

  assert.equal(FinanceCore.validateTransaction(transaction), true);
  assert.equal(FinanceCore.validateTransaction({ ...transaction, type: "transfer" }), false);
  assert.equal(FinanceCore.validateTransaction({ ...transaction, amount: 0 }), false);
  assert.equal(FinanceCore.validateTransaction({ ...transaction, date: "2026-02-30" }), false);
  assert.equal(FinanceCore.validateTransaction({ ...transaction, partner: "  " }), false);
});

test("validateAdvanceRequest enforces a 15-character reason and positive amount", () => {
  assert.equal(FinanceCore.validateAdvanceRequest("Chi phí đi công tác", 1), true);
  assert.equal(FinanceCore.validateAdvanceRequest("Lý do quá ngắn", 1), false);
  assert.equal(FinanceCore.validateAdvanceRequest("Chi phí đi công tác", 0), false);
});

test("canApproveRequest applies role, status, amount, and manager limit rules", () => {
  const request = { status: "pending", amount: 50_000_000 };
  assert.equal(FinanceCore.canApproveRequest("manager", request, 50_000_000), true);
  assert.equal(FinanceCore.canApproveRequest("manager", { ...request, amount: 50_000_001 }, 50_000_000), false);
  assert.equal(FinanceCore.canApproveRequest("ceo", { ...request, status: "forwarded" }, 50_000_000), true);
  assert.equal(FinanceCore.canApproveRequest("ceo", request, 50_000_000), false);
  assert.equal(FinanceCore.canApproveRequest("employee", request, 50_000_000), false);
});

test("escapeHtml encodes characters that could otherwise create markup", () => {
  assert.equal(FinanceCore.escapeHtml(`<img src="x" onerror='x'>`), "&lt;img src=&quot;x&quot; onerror=&#039;x&#039;&gt;");
});

test("formatMoney formats VND without fractional digits", () => {
  assert.match(FinanceCore.formatMoney(1200000), /1\.200\.000/);
});
