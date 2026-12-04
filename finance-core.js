(function (root) {
  "use strict";

  function formatMoney(value) {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
      maximumFractionDigits: 0
    }).format(Number(value) || 0);
  }

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    }[char]));
  }

  function getMonthKey(date) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(date || ""));
    if (!match) return "";

    const [, year, month, day] = match;
    const parsed = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
    if (
      parsed.getUTCFullYear() !== Number(year) ||
      parsed.getUTCMonth() + 1 !== Number(month) ||
      parsed.getUTCDate() !== Number(day)
    ) return "";

    return `${year}-${month}`;
  }

  function validateAmount(value) {
    const amount = Number(value);
    return Number.isSafeInteger(amount) && amount > 0;
  }

  function validateTransaction(transaction) {
    return Boolean(
      transaction &&
      ["income", "expense"].includes(transaction.type) &&
      String(transaction.category || "").trim() &&
      String(transaction.description || "").trim() &&
      String(transaction.partner || "").trim() &&
      getMonthKey(transaction.date) &&
      validateAmount(transaction.amount)
    );
  }

  function validateAdvanceRequest(reason, amount) {
    return String(reason || "").trim().length >= 15 && validateAmount(amount);
  }

  function canApproveRequest(role, request, managerLimit) {
    if (!request || !validateAmount(request.amount)) return false;
    return (
      (role === "manager" && request.status === "pending" && request.amount <= managerLimit) ||
      (role === "ceo" && request.status === "forwarded")
    );
  }

  function calculateMonthlyTotals(transactions, month) {
    return transactions
      .filter((item) => getMonthKey(item.date) === month && ["income", "expense"].includes(item.type))
      .reduce((totals, item) => {
        totals[item.type] += Number(item.amount) || 0;
        return totals;
      }, { income: 0, expense: 0 });
  }

  const api = {
    calculateMonthlyTotals,
    canApproveRequest,
    escapeHtml,
    formatMoney,
    getMonthKey,
    validateAdvanceRequest,
    validateAmount,
    validateTransaction
  };

  root.FinanceCore = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : window);
