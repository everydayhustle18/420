"use strict";

const CONFIG = {
  storageKey: "flowledger_state_v6",
  managerLimit: 50_000_000,
  initialCash: 1_284_500_000
};

const roleNames = {
  employee: "Nhân viên",
  manager: "Quản lý",
  ceo: "CEO",
  admin: "Quản trị viên"
};

const usersSeed = [
  { id: "employee1", name: "Nguyễn Văn A", email: "nhanvien1@flowledger.vn", password: "123456", role: "employee" },
  { id: "employee2", name: "Trần Thu B", email: "nhanvien2@flowledger.vn", password: "123456", role: "employee" },
  { id: "employee3", name: "Lê Hoàng C", email: "nhanvien3@flowledger.vn", password: "123456", role: "employee" },
  { id: "employee4", name: "Phạm Minh D", email: "nhanvien4@flowledger.vn", password: "123456", role: "employee" },
  { id: "employee5", name: "Hoàng Lan E", email: "nhanvien5@flowledger.vn", password: "123456", role: "employee" },
  { id: "manager", name: "Trần Thị B", email: "quanly@flowledger.vn", password: "123456", role: "manager" },
  { id: "ceo", name: "Lê Minh C", email: "ceo@flowledger.vn", password: "123456", role: "ceo" },
  { id: "admin", name: "Quản trị viên", email: "admin@flowledger.vn", password: "123456", role: "admin" }
];

const seedMonth = getLocalDateISO().slice(0, 7);
const seedDate = (day) => {
  const [year, month] = seedMonth.split("-").map(Number);
  const lastDay = new Date(year, month, 0).getDate();
  const today = Number(getLocalDateISO().slice(-2));
  return `${seedMonth}-${String(Math.min(day, lastDay, today)).padStart(2, "0")}`;
};
const seedOverdueDate = (daysAgo) => {
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return getLocalDateISO(date);
};
const seedMonthLabel = `${seedMonth.slice(5, 7)}/${seedMonth.slice(0, 4)}`;

const transactionsSeed = [
  { id: 1, type: "income", category: "Doanh thu", description: "Thu tiền thiết kế website", partner: "Công ty A", amount: 95_000_000, date: seedDate(10) },
  { id: 2, type: "income", category: "Dịch vụ", description: "Thu tiền dịch vụ quản lý", partner: "Công ty B", amount: 185_000_000, date: seedDate(11) },
  { id: 3, type: "income", category: "Tư vấn", description: "Thu tiền tư vấn vận hành", partner: "Công ty D", amount: 76_000_000, date: seedDate(18) },
  { id: 4, type: "expense", category: "Nhân sự", description: "Chi phí nhân sự", partner: "Công ty HRM", amount: 280_000_000, date: seedDate(8) },
  { id: 5, type: "expense", category: "Vận hành", description: "Chi phí vận hành", partner: "Alpha Tower", amount: 140_000_000, date: seedDate(3) },
  { id: 6, type: "expense", category: "Marketing", description: "Chi phí marketing", partner: "MediaBoost", amount: 94_000_000, date: seedDate(12) },
  { id: 7, type: "expense", category: "Vận chuyển", description: "Chi phí vận chuyển", partner: "Logistics Pro", amount: 76_000_000, date: seedDate(4) }
];

const requestsSeed = [
  { id: 1, employee: "Nguyễn Văn A", reason: "Mua vật tư cho hội thảo công ty", amount: 18_000_000, type: "Vận hành", status: "pending", forwardedReason: "", history: ["Tạo yêu cầu"] },
  { id: 2, employee: "Trần Thu B", reason: "Chi phí tiếp thị cho chiến dịch khai trương", amount: 75_000_000, type: "Marketing", status: "pending", forwardedReason: "", history: ["Tạo yêu cầu"] },
  { id: 3, employee: "Lê Hoàng C", reason: "Đi công tác gặp khách hàng tại Đà Nẵng", amount: 42_000_000, type: "Công tác", status: "pending", forwardedReason: "", history: ["Tạo yêu cầu"] },
  { id: 4, employee: "Phạm Minh D", reason: "Mua thiết bị phục vụ dự án mới", amount: 95_000_000, type: "Thiết bị", status: "pending", forwardedReason: "", history: ["Tạo yêu cầu"] },
  { id: 5, employee: "Hoàng Lan E", reason: "Chi phí tổ chức sự kiện khách hàng", amount: 28_000_000, type: "Sự kiện", status: "pending", forwardedReason: "", history: ["Tạo yêu cầu"] }
];

const revenueSeed = [
  { customer: "Công ty A", service: "Thiết kế website", date: seedDate(10), status: "Đã thu", amount: 95_000_000 },
  { customer: "Công ty B", service: "Dịch vụ quản lý", date: seedDate(11), status: "Đã thu", amount: 185_000_000 },
  { customer: "Công ty C", service: "Hỗ trợ marketing", date: seedDate(14), status: "Chờ thu", amount: 120_000_000 },
  { customer: "Công ty D", service: "Tư vấn vận hành", date: seedDate(18), status: "Đã thu", amount: 76_000_000 },
  { customer: "Công ty E", service: "Sản phẩm SaaS", date: seedDate(22), status: "Chờ thu", amount: 210_000_000 }
];

const expenseSeed = [
  { category: "Nhân sự", supplier: "Công ty HRM", month: seedMonthLabel, amount: 280_000_000, budget: 320_000_000 },
  { category: "Vận hành", supplier: "Alpha Tower", month: seedMonthLabel, amount: 140_000_000, budget: 170_000_000 },
  { category: "Marketing", supplier: "MediaBoost", month: seedMonthLabel, amount: 94_000_000, budget: 120_000_000 },
  { category: "Vận chuyển", supplier: "Logistics Pro", month: seedMonthLabel, amount: 76_000_000, budget: 90_000_000 }
];

const accountsSeed = [
  { name: "Vietcombank", amount: 974_500_000, type: "bank" },
  { name: "Techcombank", amount: 310_000_000, type: "bank" },
  { name: "Khách hàng A", amount: 150_000_000, type: "receivable", dueDate: seedOverdueDate(7) },
  { name: "Khách hàng B", amount: 210_000_000, type: "receivable", dueDate: seedOverdueDate(3) },
  { name: "Nhà cung cấp X", amount: 89_000_000, type: "payable" },
  { name: "Nhà cung cấp Y", amount: 125_000_000, type: "payable" }
];

const defaultState = {
  cash: CONFIG.initialCash,
  users: structuredClone(usersSeed),
  transactions: structuredClone(transactionsSeed),
  requests: structuredClone(requestsSeed),
  logs: [],
  notifications: [],
  revenue: structuredClone(revenueSeed),
  expenses: structuredClone(expenseSeed),
  accounts: structuredClone(accountsSeed),
  company: {
    name: "Công ty tư",
    taxCode: "0312345678",
    address: "Hà Nội"
  },
  preferences: {
    budgetAlerts: true,
    receivableReminders: true
  }
};

let state = loadState();
let currentUser = null;
let currentSection = "dashboard";
let searchText = "";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function createDefaultState() {
  return structuredClone(defaultState);
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG.storageKey));
    if (!saved) return createDefaultState();

    return {
      ...createDefaultState(),
      ...saved,
      users: Array.isArray(saved.users) ? saved.users : usersSeed,
      transactions: Array.isArray(saved.transactions) ? saved.transactions : transactionsSeed,
      requests: Array.isArray(saved.requests) ? saved.requests : requestsSeed,
      logs: Array.isArray(saved.logs) ? saved.logs : [],
      notifications: Array.isArray(saved.notifications) ? saved.notifications : [],
      revenue: Array.isArray(saved.revenue) ? saved.revenue : revenueSeed,
      expenses: Array.isArray(saved.expenses) ? saved.expenses : expenseSeed,
      accounts: Array.isArray(saved.accounts) ? saved.accounts : accountsSeed,
      company: { ...createDefaultState().company, ...(saved.company || {}) },
      preferences: { ...createDefaultState().preferences, ...(saved.preferences || {}) }
    };
  } catch (error) {
    console.error("Không thể đọc dữ liệu đã lưu; đang dùng dữ liệu mẫu.", error);
    return createDefaultState();
  }
}

function saveState() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Không thể lưu dữ liệu tài chính.", error);
    showToast("Không thể lưu dữ liệu trên trình duyệt. Hãy kiểm tra dung lượng lưu trữ.");
    return false;
  }
}

function formatMoney(value) {
  return FinanceCore.formatMoney(value);
}

function escapeHtml(value = "") {
  return FinanceCore.escapeHtml(value);
}

function statusLabel(status) {
  return {
    pending: "Chờ duyệt",
    forwarded: "Chuyển CEO",
    approved: "Đã duyệt",
    rejected: "Từ chối"
  }[status] || status;
}

function statusBadgeClass(status) {
  return {
    pending: "pending",
    forwarded: "forwarded",
    approved: "approved",
    rejected: "rejected"
  }[status] || "pending";
}

function showToast(message) {
  const toast = $("#toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2600);
}

function addLog(message, type = "info") {
  const entry = {
    id: Date.now(),
    message,
    type,
    time: new Date().toLocaleString("vi-VN")
  };

  state.logs.unshift(entry);
  state.logs = state.logs.slice(0, 100);

  state.notifications.unshift({
    ...entry,
    read: false
  });
  state.notifications = state.notifications.slice(0, 100);

  saveState();
  renderLogs();
  renderNotifications();
  showToast(message);
}

function notifyUser(targetName, message) {
  const user = state.users.find((u) => u.name === targetName);
  if (!user) return;

  state.notifications.unshift({
    id: Date.now(),
    message,
    type: "notification",
    targetEmail: user.email,
    time: new Date().toLocaleString("vi-VN"),
    read: false
  });

  saveState();
  renderNotifications();
}

function getSearchQuery() {
  return searchText.trim().toLowerCase();
}

function matchesSearch(...values) {
  const query = getSearchQuery();
  if (!query) return true;
  return values.some((value) => String(value ?? "").toLowerCase().includes(query));
}

function getLocalDateISO(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getMonthKey(date) {
  return FinanceCore.getMonthKey(date);
}

function getReportingMonth() {
  const months = state.transactions
    .map((item) => getMonthKey(item.date))
    .filter(Boolean)
    .sort();
  return months[months.length - 1] || getLocalDateISO().slice(0, 7);
}

function formatMonthLabel(month) {
  const [year, monthNumber] = month.split("-").map(Number);
  return new Intl.DateTimeFormat("vi-VN", {
    month: "long",
    year: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(year, monthNumber - 1, 1)));
}

function formatMonthTick(month) {
  const [year, monthNumber] = month.split("-").map(Number);
  return `T${monthNumber}/${String(year).slice(-2)}`;
}

function getMonthTransactions(month = getReportingMonth()) {
  return state.transactions.filter((item) => getMonthKey(item.date) === month);
}

function getTotals() {
  return FinanceCore.calculateMonthlyTotals(state.transactions, getReportingMonth());
}

function adjustCashBalance(delta) {
  state.cash += delta;
  const operatingAccount = state.accounts.find((item) => item.type === "bank");
  if (operatingAccount) operatingAccount.amount += delta;
}

function renderBudgetAlerts() {
  const list = $("#budgetAlerts");
  if (!list) return;

  if (!state.preferences.budgetAlerts) {
    list.innerHTML = "<p>Cảnh báo ngân sách đang tắt trong phần Cài đặt.</p>";
    return;
  }

  const expensesByCategory = new Map();
  getMonthTransactions()
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      expensesByCategory.set(
        item.category,
        (expensesByCategory.get(item.category) || 0) + Number(item.amount || 0)
      );
    });

  const items = state.expenses.filter((item) => Number(item.budget) > 0);
  list.innerHTML = items.length
    ? items.map((item) => {
        const spent = expensesByCategory.get(item.category) || 0;
        const ratio = (spent / item.budget) * 100;
        const width = Math.min(100, Math.max(0, ratio));
        const status = ratio > 100 ? "Vượt ngân sách" : ratio >= 80 ? "Gần chạm ngưỡng" : "Trong ngân sách";
        const statusClass = ratio > 100 ? "danger" : ratio >= 80 ? "warning" : "positive";
        return `
          <div class="budget-item">
            <div class="budget-head">
              <span class="budget-name">${escapeHtml(item.category)}</span>
              <span class="budget-percent ${statusClass}">${ratio.toFixed(0)}% · ${status}</span>
            </div>
            <div class="budget-amounts">${formatMoney(spent)} / ${formatMoney(item.budget)}</div>
            <div class="progress" role="progressbar" aria-label="Ngân sách ${escapeHtml(item.category)}"
              aria-valuenow="${Math.min(100, Math.round(ratio))}" aria-valuemin="0" aria-valuemax="100">
              <div class="progress-bar" style="width:${width}%"></div>
            </div>
          </div>
        `;
      }).join("")
    : "<p>Chưa có danh mục ngân sách.</p>";
}

function renderSummary() {
  const totals = getTotals();
  const monthLabel = formatMonthLabel(getReportingMonth());
  const profit = totals.income - totals.expense;
  const margin = totals.income ? (profit / totals.income) * 100 : 0;

  $("#revenueValue").textContent = formatMoney(totals.income);
  $("#expenseValue").textContent = formatMoney(totals.expense);
  $("#profitValue").textContent = formatMoney(profit);
  $("#marginValue").textContent = `${margin.toFixed(1)}%`;
  $("#currentBalance").textContent = formatMoney(state.cash);
  $("#revenuePeriodLabel").textContent = monthLabel;
  $("#dashboardExpensePeriodLabel").textContent = monthLabel;
  $("#profitPeriodLabel").textContent = monthLabel;
  $("#marginPeriodLabel").textContent = monthLabel;
}

function getMonthlyExpenseCategories() {
  const amounts = getMonthTransactions()
    .filter((item) => item.type === "expense")
    .reduce((categories, item) => {
      categories.set(item.category, (categories.get(item.category) || 0) + Number(item.amount || 0));
      return categories;
    }, new Map());
  const colors = ["#2563eb", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];

  return Array.from(amounts, ([label, amount], index) => ({
    label,
    amount,
    color: colors[index % colors.length]
  }));
}

function renderDashboardExpenseChart() {
  const chart = $("#donutChart");
  const legend = $("#donutLegend");
  if (!chart || !legend) return;

  const items = getMonthlyExpenseCategories();
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  if (!total) {
    chart.style.background = "conic-gradient(#e2e8f0 0 100%)";
    legend.innerHTML = "<p>Chưa có dữ liệu</p>";
    return;
  }

  let start = 0;
  chart.style.background = `conic-gradient(${items.map((item) => {
    const end = start + (item.amount / total) * 100;
    const segment = `${item.color} ${start}% ${end}%`;
    start = end;
    return segment;
  }).join(", ")})`;
  legend.innerHTML = items.map((item) => `
    <div class="legend-item">
      <span class="legend-dot" style="background:${item.color}"></span>
      <span>${escapeHtml(item.label)} (${((item.amount / total) * 100).toFixed(1)}%)</span>
    </div>
  `).join("");
}

function renderTransactions() {
  const body = $("#transactionTableBody");
  if (!body) return;

  const typeFilter = $("#filterType")?.value || "all";
  const items = state.transactions.filter((item) => {
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    const matchesQuery = matchesSearch(item.description, item.partner, item.category, item.date);
    return matchesType && matchesQuery;
  });

  body.innerHTML = items.length
    ? items.map((item) => `
      <tr>
        <td><span class="badge ${item.type === "income" ? "income" : "expense"}">${item.type === "income" ? "Thu" : "Chi"}</span></td>
        <td>${escapeHtml(item.description)}</td>
        <td>${escapeHtml(item.date)}</td>
        <td>${escapeHtml(item.partner)}</td>
        <td class="amount ${item.type === "income" ? "income" : "expense"}">${formatMoney(item.amount)}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="5" class="empty-cell">Không có dữ liệu phù hợp</td></tr>`;
}

function renderRevenue() {
  const month = getReportingMonth();
  const rows = getRevenueRows(month);
  const items = rows.filter((item) =>
    matchesSearch(item.customer, item.service, item.status, item.date)
  );
  const totalReceived = rows
    .filter((item) => item.status === "Đã thu")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalPending = rows
    .filter((item) => item.status === "Chờ thu")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const rate = totalReceived + totalPending ? (totalReceived / (totalReceived + totalPending)) * 100 : 0;

  $("#revenueActual").textContent = formatMoney(totalReceived);
  $("#revenuePending").textContent = formatMoney(totalPending);
  $("#collectionRate").textContent = `${rate.toFixed(1)}%`;
  $("#revenueActualPeriodLabel").textContent = formatMonthLabel(month);
  $("#revenuePendingPeriodLabel").textContent = formatMonthLabel(month);

  $("#revenueTableBody").innerHTML = items.length
    ? items.map((item) => `
      <tr>
        <td>${escapeHtml(item.customer)}</td>
        <td>${escapeHtml(item.service)}</td>
        <td>${escapeHtml(item.date)}</td>
        <td><span class="badge ${item.status === "Đã thu" ? "income" : "pending"}">${escapeHtml(item.status)}</span></td>
        <td class="amount income">${formatMoney(item.amount)}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="5" class="empty-cell">Không có dữ liệu phù hợp</td></tr>`;
}

function getRevenueRows(month = getReportingMonth()) {
  const collected = state.transactions
    .filter((item) => item.type === "income" && getMonthKey(item.date) === month)
    .map((item) => ({
      customer: item.partner,
      service: item.description,
      date: item.date,
      status: "Đã thu",
      amount: Number(item.amount) || 0
    }));
  const pending = state.revenue
    .filter((item) => item.status === "Chờ thu" && getMonthKey(item.date) === month);

  return [...collected, ...pending];
}

function renderExpenses() {
  const month = getReportingMonth();
  const groupedExpenses = new Map();
  getMonthTransactions(month)
    .filter((item) => item.type === "expense")
    .forEach((item) => {
      const key = `${item.category}\u0000${item.partner}`;
      const current = groupedExpenses.get(key) || {
        category: item.category,
        supplier: item.partner,
        month,
        amount: 0
      };
      current.amount += Number(item.amount || 0);
      groupedExpenses.set(key, current);
    });

  const allExpenseItems = Array.from(groupedExpenses.values())
    .map((item) => ({
      ...item,
      budget: state.expenses.find((expense) => expense.category === item.category)?.budget || 0
    }));
  const visibleExpenseItems = allExpenseItems
    .filter((item) => matchesSearch(item.category, item.supplier, formatMonthLabel(item.month)));

  const total = allExpenseItems.reduce((sum, item) => sum + item.amount, 0);
  const fixed = allExpenseItems
    .filter((item) => ["Nhân sự", "Vận hành", "Ứng tiền"].includes(item.category))
    .reduce((sum, item) => sum + item.amount, 0);

  $("#expenseMonth").textContent = formatMoney(total);
  $("#fixedExpense").textContent = formatMoney(fixed);
  $("#variableExpense").textContent = formatMoney(total - fixed);
  $("#expenseMonthLabel").textContent = formatMonthLabel(month);

  $("#expenseTableBody").innerHTML = visibleExpenseItems.length
    ? visibleExpenseItems.map((item) => `
      <tr>
        <td>${escapeHtml(item.category)}</td>
        <td>${escapeHtml(item.supplier)}</td>
        <td>${escapeHtml(item.month.split("-").reverse().join("/"))}</td>
        <td class="amount expense">${formatMoney(item.amount)}</td>
        <td>${item.budget ? formatMoney(item.budget) : "Chưa đặt"}</td>
      </tr>
    `).join("")
    : `<tr><td colspan="5" class="empty-cell">Không có dữ liệu phù hợp</td></tr>`;
}

function renderAccounts() {
  const receiveTotal = state.accounts
    .filter((item) => item.type === "receivable")
    .reduce((sum, item) => sum + item.amount, 0);

  const payTotal = state.accounts
    .filter((item) => item.type === "payable")
    .reduce((sum, item) => sum + item.amount, 0);

  const bankList = state.accounts
    .filter((item) => item.type === "bank" && matchesSearch(item.name))
    .map((item) => `
      <div class="account-item">
        <span class="account-name">${escapeHtml(item.name)}</span>
        <span class="account-amount positive">${formatMoney(item.amount)}</span>
      </div>
    `).join("");

  const arApList = state.accounts
    .filter((item) => item.type !== "bank" && matchesSearch(item.name))
    .map((item) => `
      <div class="account-item">
        <span class="account-name">${escapeHtml(item.name)}</span>
        <span class="account-amount ${item.type === "receivable" ? "positive" : "negative"}">
          ${item.type === "receivable" ? "+" : "-"}${formatMoney(item.amount)}
        </span>
      </div>
    `).join("");

  $("#cashBalance").textContent = formatMoney(state.cash);
  $("#receivableBalance").textContent = formatMoney(receiveTotal);
  $("#payableBalance").textContent = formatMoney(payTotal);

  $("#bankAccountsList").innerHTML = bankList || "<p>Không có dữ liệu phù hợp.</p>";
  $("#arApList").innerHTML = arApList || "<p>Không có dữ liệu phù hợp.</p>";
}

function renderDonutChart(element, items) {
  if (!items.length) {
    element.innerHTML = "<p>Chưa có dữ liệu</p>";
    return;
  }

  const total = items.reduce((sum, item) => sum + item.amount, 0) || 1;
  let start = 0;

  const gradient = items.map((item) => {
    const end = start + (item.amount / total) * 100;
    const segment = `${item.color} ${start}% ${end}%`;
    start = end;
    return segment;
  }).join(", ");

  element.innerHTML = `
    <div class="donut-report" style="background: conic-gradient(${gradient})"></div>
    <div class="donut-legend">
      ${items.map((item) => `
        <div class="legend-row">
          <span class="legend-dot" style="background:${item.color};"></span>
          <span>${escapeHtml(item.label)} (${((item.amount / total) * 100).toFixed(1)}%)</span>
        </div>
      `).join("")}
    </div>
  `;
}

function renderReports() {
  const totals = getTotals();
  const profit = totals.income - totals.expense;
  const margin = totals.income ? (profit / totals.income) * 100 : 0;
  const receivables = state.accounts
    .filter((item) => item.type === "receivable")
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const totalAssets = state.cash + receivables;

  $("#grossProfit").textContent = formatMoney(profit);
  $("#netProfit").textContent = `${margin.toFixed(1)}%`;
  $("#roaValue").textContent = `${(totalAssets ? (profit / totalAssets) * 100 : 0).toFixed(1)}%`;

  renderDonutChart($("#profitTrendChart"), getMonthlyExpenseCategories());

  const kpis = [
    { label: "Tỷ lệ chi phí trên doanh thu", value: totals.income ? (totals.expense / totals.income) * 100 : 0, suffix: "%" },
    { label: "Số dư tiền mặt", value: state.cash, suffix: "money" }
  ];

  $("#kpiList").innerHTML = kpis.map((item) => `
    <div class="kpi-item">
      <div class="kpi-meta">
        <span>${escapeHtml(item.label)}</span>
        <span class="kpi-value">
          ${item.suffix === "%" ? `${item.value.toFixed(1)}%` : formatMoney(item.value)}
        </span>
      </div>
      <div class="progress">
        <div class="progress-bar" style="width:${Math.min(100, Math.max(0, item.value))}%"></div>
      </div>
    </div>
  `).join("");
}

function renderCashflow() {
  const chart = $("#cashflowChart");
  if (!chart) return;

  const periodSelect = $("#periodSelect");
  const period = periodSelect?.value === "12" ? 12 : 6;
  const latestMonth = getReportingMonth();
  const [year, month] = latestMonth.split("-").map(Number);
  const monthCount = period;
  const monthKeys = Array.from({ length: monthCount }, (_, index) => {
    const date = new Date(Date.UTC(year, month - (monthCount - 1 - index) - 1, 1));
    return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}`;
  });
  const monthMap = new Map();

  monthKeys.forEach((month) => monthMap.set(month, { income: 0, expense: 0 }));
  state.transactions.forEach((item) => {
    const month = getMonthKey(item.date);
    if (!monthMap.has(month) || !["income", "expense"].includes(item.type)) return;
    monthMap.get(month)[item.type] += Number(item.amount || 0);
  });

  const months = Array.from(monthMap.entries());
  const maxValue = months.reduce((max, [, item]) => Math.max(max, item.income, item.expense), 1);
  $("#cashflowTitle").textContent = `Dòng tiền ${period} tháng`;

  chart.innerHTML = months.length
    ? months.map(([month, item]) => `
      <div class="bar-group">
        <div class="bar-stack">
          <div class="bar income" title="Thu: ${formatMoney(item.income)}" style="height:${(item.income / maxValue) * 180}px"></div>
          <div class="bar expense" title="Chi: ${formatMoney(item.expense)}" style="height:${(item.expense / maxValue) * 180}px"></div>
        </div>
        <div class="month-label" title="${escapeHtml(formatMonthLabel(month))}">${escapeHtml(formatMonthTick(month))}</div>
      </div>
    `).join("")
    : "<p>Chưa có dữ liệu</p>";
}

function getVisibleRequests() {
  if (!currentUser) return [];

  let items = [...state.requests];

  if (currentUser.role === "employee") {
    items = items.filter((item) => item.employee === currentUser.name);
  } else if (currentUser.role === "manager") {
    items = items.filter((item) => item.status === "pending" || item.status === "forwarded");
  } else if (currentUser.role === "ceo") {
    items = items.filter((item) => item.status === "forwarded");
  }

  return items.filter((item) =>
    matchesSearch(item.employee, item.reason, item.type, statusLabel(item.status))
  );
}

function renderRequests() {
  const body = $("#advanceTableBody");
  if (!body) return;

  const list = getVisibleRequests();
  const pendingCount = state.requests.filter((item) => ["pending", "forwarded"].includes(item.status)).length;
  const approvedCount = state.requests.filter((item) => item.status === "approved").length;
  const approvedAmount = state.requests
    .filter((item) => item.status === "approved")
    .reduce((sum, item) => sum + item.amount, 0);

  $("#pendingAdvanceCount").textContent = String(pendingCount);
  $("#approvedAdvanceCount").textContent = String(approvedCount);
  $("#totalAdvanceAmount").textContent = formatMoney(approvedAmount);

  body.innerHTML = list.length
    ? list.map((request) => {
        let actions = `<button class="action-btn forward" data-detail="${request.id}" type="button">Chi tiết</button>`;

        if (currentUser?.role === "manager" && request.status === "pending" && request.amount <= CONFIG.managerLimit) {
          actions += `
            <button class="action-btn approve" data-action="approve" data-id="${request.id}" type="button">Duyệt</button>
            <button class="action-btn reject" data-action="reject" data-id="${request.id}" type="button">Từ chối</button>
          `;
        } else if (currentUser?.role === "manager" && request.status === "pending" && request.amount > CONFIG.managerLimit) {
          actions += `
            <button class="action-btn forward" data-action="forward" data-id="${request.id}" type="button">Đẩy CEO</button>
            <button class="action-btn reject" data-action="reject" data-id="${request.id}" type="button">Từ chối</button>
          `;
        } else if (currentUser?.role === "ceo" && request.status === "forwarded") {
          actions += `
            <button class="action-btn approve" data-action="approve" data-id="${request.id}" type="button">Duyệt</button>
            <button class="action-btn reject" data-action="reject" data-id="${request.id}" type="button">Từ chối</button>
          `;
        } else if (currentUser?.role === "employee" && request.employee === currentUser.name) {
          actions = `<button class="action-btn forward" data-detail="${request.id}" type="button">Chi tiết</button>`;
        }

        return `
          <tr>
            <td>${escapeHtml(request.employee)}</td>
            <td>${escapeHtml(request.reason)}</td>
            <td class="amount">${formatMoney(request.amount)}</td>
            <td><span class="badge ${statusBadgeClass(request.status)}">${statusLabel(request.status)}</span></td>
            <td><div class="action-group">${actions}</div></td>
          </tr>
        `;
      }).join("")
    : `<tr><td colspan="5" class="empty-cell">Không có dữ liệu phù hợp</td></tr>`;
}

function openRequestDetail(id) {
  const request = state.requests.find((item) => Number(item.id) === Number(id));
  if (!request) return;

  const notes = request.history?.length
    ? request.history.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
    : "<li>Chưa có lịch sử</li>";

  $("#advanceDetailContent").innerHTML = `
    <div class="detail-box">
      <div class="detail-grid">
        <div class="detail-item"><span>Người yêu cầu</span><strong>${escapeHtml(request.employee)}</strong></div>
        <div class="detail-item"><span>Số tiền</span><strong>${formatMoney(request.amount)}</strong></div>
        <div class="detail-item"><span>Loại chi phí</span><strong>${escapeHtml(request.type)}</strong></div>
        <div class="detail-item"><span>Trạng thái</span><strong>${statusLabel(request.status)}</strong></div>
      </div>
      <p class="detail-note"><strong>Lý do:</strong> ${escapeHtml(request.reason)}</p>
      ${request.forwardedReason ? `<p class="detail-note"><strong>Lý do chuyển CEO:</strong> ${escapeHtml(request.forwardedReason)}</p>` : ""}
      <div class="detail-note">
        <strong>Lịch sử:</strong>
        <ul>${notes}</ul>
      </div>
    </div>
  `;

  $("#advanceDetailModal").classList.remove("hidden");
}

function addHistory(request, message) {
  request.history = request.history || [];
  request.history.unshift(`${new Date().toLocaleString("vi-VN")} — ${message}`);
}

function handleRequestAction(id, action) {
  const request = state.requests.find((item) => Number(item.id) === Number(id));
  if (!request || !currentUser) return;

  const canManagerApprove = FinanceCore.canApproveRequest(currentUser.role, request, CONFIG.managerLimit) &&
    currentUser.role === "manager";
  const canManagerForward = currentUser.role === "manager" && request.status === "pending" && request.amount > CONFIG.managerLimit;
  const canCEOApprove = FinanceCore.canApproveRequest(currentUser.role, request, CONFIG.managerLimit) &&
    currentUser.role === "ceo";

  if (action === "approve" && !(canManagerApprove || canCEOApprove)) return;
  if (action === "reject" && !(canManagerApprove || canManagerForward || canCEOApprove)) return;
  if (action === "forward" && !canManagerForward) return;

  if (action === "approve") {
    if (state.cash < request.amount) {
      showToast("Số dư tiền mặt không đủ để duyệt yêu cầu ứng tiền.");
      return;
    }

    request.status = "approved";
    request.forwardedReason = "";
    request.approvedAt = getLocalDateISO();
    adjustCashBalance(-request.amount);

    state.transactions.unshift({
      id: Date.now(),
      type: "expense",
      category: "Ứng tiền",
      description: `Ứng tiền cho ${request.employee}`,
      partner: request.employee,
      amount: request.amount,
      date: request.approvedAt
    });

    addHistory(request, `${currentUser.name} đã duyệt yêu cầu.`);
    addLog(`${currentUser.name} đã duyệt ứng tiền ${formatMoney(request.amount)} cho ${request.employee}.`, "success");
    notifyUser(request.employee, `Yêu cầu ứng tiền ${formatMoney(request.amount)} của bạn đã được duyệt.`);
  }

  if (action === "reject") {
    request.status = "rejected";
    addHistory(request, `${currentUser.name} đã từ chối yêu cầu.`);
    addLog(`${currentUser.name} đã từ chối ứng tiền cho ${request.employee}.`, "warning");
    notifyUser(request.employee, `Yêu cầu ứng tiền của bạn đã bị từ chối.`);
  }

  if (action === "forward") {
    const reason = prompt("Nhập lý do chuyển lên CEO (ít nhất 15 ký tự):")?.trim();
    if (!reason || reason.length < 15) {
      alert("Lý do chuyển CEO không hợp lệ. Vui lòng nhập tối thiểu 15 ký tự.");
      return;
    }

    request.status = "forwarded";
    request.forwardedReason = reason;
    addHistory(request, `${currentUser.name} đã chuyển lên CEO.`);
    addLog(`${currentUser.name} đã đẩy yêu cầu ứng tiền lên CEO.`, "info");
    notifyUser("Lê Minh C", `${request.employee} có yêu cầu ứng tiền ${formatMoney(request.amount)} cần phê duyệt.`);
  }

  saveState();
  renderApp();
}

function renderAdminUsers() {
  const body = $("#adminUserTable");
  if (!body) return;

  body.innerHTML = state.users.map((user) => `
    <tr>
      <td>${escapeHtml(user.name)}</td>
      <td>${escapeHtml(user.email)}</td>
      <td>
        <select data-role-user="${user.id}" ${user.role === "admin" ? "disabled" : ""}>
          ${Object.entries(roleNames).map(([key, label]) => `
            <option value="${key}" ${key === user.role ? "selected" : ""}>${label}</option>
          `).join("")}
        </select>
      </td>
      <td>
        <button class="action-btn reject" data-remove-user="${user.id}" type="button" ${user.role === "admin" ? "disabled" : ""}>Xóa</button>
      </td>
    </tr>
  `).join("");
}

function addAdminUser(event) {
  event.preventDefault();

  if (currentUser?.role !== "admin") return;

  const name = $("#adminNameInput").value.trim();
  const email = $("#adminEmailInput").value.trim().toLowerCase();
  const role = $("#adminRoleInput").value;

  if (!name || !email || state.users.some((u) => u.email.toLowerCase() === email)) {
    alert("Vui lòng nhập thông tin hợp lệ và email chưa tồn tại.");
    return;
  }

  state.users.push({
    id: `user-${Date.now()}`,
    name,
    email,
    password: "123456",
    role
  });

  saveState();
  $("#adminUserForm").reset();
  addLog(`Quản trị viên thêm người dùng ${name} (${roleNames[role]}).`, "admin");
  renderAdminUsers();
}

function handleAdminTable(event) {
  const roleSelect = event.target.closest("[data-role-user]");
  if (roleSelect) {
    const user = state.users.find((u) => u.id === roleSelect.dataset.roleUser);
    if (!user || currentUser?.role !== "admin") return;

    user.role = roleSelect.value;
    saveState();
    addLog(`Vai trò của ${user.name} được đổi thành ${roleNames[user.role]}.`, "admin");
    renderAdminUsers();
    renderUserUI();
    return;
  }

  const removeBtn = event.target.closest("[data-remove-user]");
  if (removeBtn) {
    const user = state.users.find((u) => u.id === removeBtn.dataset.removeUser);
    if (!user || currentUser?.role !== "admin") return;

    if (user.role === "admin") return;
    if (!confirm(`Xóa người dùng ${user.name}?`)) return;

    state.users = state.users.filter((u) => u.id !== user.id);
    saveState();
    addLog(`Quản trị viên xóa người dùng ${user.name}.`, "admin");
    renderAdminUsers();
  }
}

function renderLogs() {
  const activityList = $("#activityLogList");
  const systemList = $("#systemLogList");

  const html = state.logs.slice(0, 10).map((item) => `
    <div class="log-item">
      <strong>${escapeHtml(item.type.toUpperCase())}</strong> — ${escapeHtml(item.message)}
      <br><small>${escapeHtml(item.time)}</small>
    </div>
  `).join("");

  if (activityList) activityList.innerHTML = html || "<p>Chưa có hoạt động.</p>";
  if (systemList) systemList.innerHTML = html || "<p>Chưa có hoạt động.</p>";
}

function renderNotifications() {
  const list = $("#notificationList");
  if (!list) return;

  const notifications = state.notifications.filter((item) =>
    !item.targetEmail || item.targetEmail === currentUser?.email
  );
  const reminders = state.preferences.receivableReminders
    ? state.accounts
      .filter((item) => item.type === "receivable" && item.dueDate && item.dueDate < getLocalDateISO())
      .map((item) => ({
        id: `receivable-${item.name}`,
        message: `Khoản phải thu ${formatMoney(item.amount)} từ ${item.name} đã quá hạn từ ${item.dueDate}.`,
        type: "reminder",
        time: item.dueDate,
        read: false
      }))
    : [];
  const visible = [...notifications, ...reminders];

  list.innerHTML = visible.length
    ? visible.slice(0, 20).map((item) => `
      <div class="notification-item">
        <strong>${escapeHtml(item.type?.toUpperCase() || "INFO")}</strong> — ${escapeHtml(item.message)}
        <br><small>${escapeHtml(item.time)}</small>
      </div>
    `).join("")
    : "<p>Chưa có thông báo.</p>";
}

function renderUserUI() {
  if (!currentUser) return;

  $("#currentUserName").textContent = currentUser.name;
  $("#currentUserRole").textContent = roleNames[currentUser.role];
  $("#userAvatar").textContent = currentUser.name.charAt(0).toUpperCase();

  const adminNav = $('.nav-item[data-target="admin"]');
  if (adminNav) {
    adminNav.style.display = currentUser.role === "admin" ? "flex" : "none";
  }

  const newAdvanceBtn = $("#newAdvanceBtn");
  if (newAdvanceBtn) {
    newAdvanceBtn.style.display = ["employee", "manager"].includes(currentUser.role) ? "inline-flex" : "none";
  }

  const addTransactionBtn = $("#addTransactionBtn");
  if (addTransactionBtn) {
    addTransactionBtn.style.display = ["manager", "admin"].includes(currentUser.role) ? "inline-flex" : "none";
  }

  const addExpenseBtn = $("#addExpenseBtn");
  if (addExpenseBtn) {
    addExpenseBtn.style.display = ["manager", "admin"].includes(currentUser.role) ? "inline-flex" : "none";
  }

  const saveSettingsBtn = $("#saveSettingsBtn");
  if (saveSettingsBtn) {
    saveSettingsBtn.style.display = currentUser.role === "admin" ? "inline-flex" : "none";
  }
}

function renderApp() {
  renderSummary();
  renderTransactions();
  renderRevenue();
  renderExpenses();
  renderAccounts();
  renderReports();
  renderRequests();
  renderAdminUsers();
  renderLogs();
  renderNotifications();
  renderCashflow();
  renderDashboardExpenseChart();
  renderBudgetAlerts();
  renderSettings();
  renderUserUI();
}

function renderSettings() {
  if (!state.company || !state.preferences) return;

  $("#brandName").textContent = state.company.name || "An Tín";
  $("#loginBrandName").textContent = state.company.name || "An Tín";
  $("#companyNameInput").value = state.company.name || "";
  $("#companyTaxCodeInput").value = state.company.taxCode || "";
  $("#companyAddressInput").value = state.company.address || "";
  $("#budgetAlertSetting").checked = Boolean(state.preferences.budgetAlerts);
  $("#receivableReminderSetting").checked = Boolean(state.preferences.receivableReminders);
}

function setSection(sectionId) {
  currentSection = sectionId;

  $$(".page-section").forEach((section) => {
    section.classList.toggle("active", section.id === sectionId);
  });

  $$(".nav-item").forEach((item) => {
    item.classList.toggle("active", item.dataset.target === sectionId);
  });

  const titles = {
    dashboard: "Hệ thống tài chính doanh nghiệp SME",
    revenue: "Doanh thu",
    expenses: "Chi phí",
    accounts: "Tài khoản",
    advance: "Ứng tiền",
    reports: "Báo cáo",
    settings: "Cài đặt",
    admin: "Quản trị viên"
  };

  $("#pageTitle").textContent = titles[sectionId] || "An Tín";
}

function login(event) {
  event.preventDefault();

  const email = $("#emailInput").value.trim().toLowerCase();
  const password = $("#passwordInput").value;
  const role = $("#roleSelect").value;

  const user = state.users.find((item) =>
    item.email.toLowerCase() === email &&
    item.password === password &&
    item.role === role
  );

  if (!user) {
    alert("Thông tin đăng nhập không hợp lệ.");
    return;
  }

  currentUser = user;
  $("#loginScreen").classList.add("hidden");
  $("#appShell").classList.remove("hidden");

  addLog(`${user.name} đăng nhập hệ thống với vai trò ${roleNames[user.role]}.`, "info");
  setSection("dashboard");
  renderApp();
}

function logout() {
  currentUser = null;
  $("#appShell").classList.add("hidden");
  $("#loginScreen").classList.remove("hidden");
  $("#notificationPanel").classList.add("hidden");
  $("#loginForm").reset();
}

function openAdvanceModal() {
  if (!currentUser || !["employee", "manager"].includes(currentUser.role)) return;
  $("#advanceModal").classList.remove("hidden");
}

function closeAdvanceModal() {
  $("#advanceModal").classList.add("hidden");
  $("#advanceForm").reset();
}

function submitAdvanceRequest(event) {
  event.preventDefault();

  if (!currentUser || !["employee", "manager"].includes(currentUser.role)) return;

  const reason = $("#advanceReason").value.trim();
  const amount = Number($("#advanceAmount").value);
  const type = $("#advanceType").selectedOptions[0].textContent;

  if (!FinanceCore.validateAdvanceRequest(reason, amount)) {
    alert("Lý do phải có ít nhất 15 ký tự và số tiền > 0.");
    return;
  }

  const request = {
    id: Date.now(),
    employee: currentUser.name,
    type,
    reason,
    amount,
    status: "pending",
    forwardedReason: "",
    history: [`${new Date().toLocaleString("vi-VN")} — ${currentUser.name} tạo yêu cầu.`]
  };

  state.requests.unshift(request);
  saveState();

  addLog(`${currentUser.name} tạo yêu cầu ứng tiền ${formatMoney(amount)}.`, "info");
  notifyUser("Trần Thị B", `${currentUser.name} đã gửi đề nghị ứng tiền ${formatMoney(amount)} cần duyệt.`);

  closeAdvanceModal();
  renderApp();
}

function saveTransaction(event) {
  event.preventDefault();

  if (!currentUser || !["manager", "admin"].includes(currentUser.role)) return;

  const transaction = {
    id: Date.now(),
    type: $("#typeInput").value,
    category: $("#categoryInput").value.trim(),
    description: $("#descriptionInput").value.trim(),
    partner: $("#partnerInput").value.trim(),
    amount: Number($("#amountInput").value),
    date: $("#dateInput").value
  };

  if (!FinanceCore.validateTransaction(transaction)) {
    showToast("Vui lòng nhập đủ thông tin và số tiền nguyên dương hợp lệ.");
    return;
  }

  if (transaction.type === "expense" && transaction.amount > state.cash) {
    showToast("Số dư tiền mặt không đủ để ghi nhận khoản chi này.");
    return;
  }

  state.transactions.unshift(transaction);
  adjustCashBalance(transaction.type === "income" ? transaction.amount : -transaction.amount);

  saveState();
  addLog(`${currentUser.name} lưu giao dịch mới: ${transaction.description}.`, "info");

  $("#transactionForm").reset();
  $("#transactionModal").classList.add("hidden");
  renderApp();
}

function openTransactionModal(type = "income") {
  if (!currentUser || !["manager", "admin"].includes(currentUser.role)) return;
  $("#typeInput").value = type;
  $("#transactionModal").classList.remove("hidden");
}

function exportRevenueReport() {
  const month = getReportingMonth();
  const rows = getRevenueRows(month)
    .filter((item) => matchesSearch(item.customer, item.service, item.status, item.date));
  const quote = (value) => `"${String(value ?? "").replace(/"/g, '""')}"`;
  const csv = [
    ["Khách hàng", "Dịch vụ", "Ngày", "Trạng thái", "Số tiền (VND)"],
    ...rows.map((item) => [item.customer, item.service, item.date, item.status, item.amount])
  ].map((row) => row.map(quote).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `doanh-thu-${month}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Đã xuất báo cáo doanh thu ${formatMonthLabel(month)}.`);
}

/* ---------- Event binding ---------- */

$("#loginForm").addEventListener("submit", login);
$("#logoutBtn").addEventListener("click", logout);

$("#newAdvanceBtn").addEventListener("click", openAdvanceModal);
$("#closeAdvanceModal").addEventListener("click", closeAdvanceModal);
$("#cancelAdvanceBtn").addEventListener("click", closeAdvanceModal);
$("#advanceForm").addEventListener("submit", submitAdvanceRequest);

$("#closeAdvanceDetailModal").addEventListener("click", () => $("#advanceDetailModal").classList.add("hidden"));
$("#closeDetailBtn").addEventListener("click", () => $("#advanceDetailModal").classList.add("hidden"));

$("#addTransactionBtn").addEventListener("click", () => openTransactionModal("income"));
$("#addExpenseBtn").addEventListener("click", () => openTransactionModal("expense"));
$("#exportRevenueBtn").addEventListener("click", exportRevenueReport);
$("#closeModalBtn").addEventListener("click", () => $("#transactionModal").classList.add("hidden"));
$("#cancelBtn").addEventListener("click", () => $("#transactionModal").classList.add("hidden"));
$("#transactionForm").addEventListener("submit", saveTransaction);

$("#notificationBtn").addEventListener("click", () => $("#notificationPanel").classList.toggle("hidden"));

$("#searchInput").addEventListener("input", (event) => {
  searchText = event.target.value;
  renderApp();
});

$("#filterType").addEventListener("change", renderTransactions);
$("#periodSelect").addEventListener("change", renderCashflow);

$$(".nav-item").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    setSection(item.dataset.target);
  });
});

$("#advanceTableBody").addEventListener("click", (event) => {
  const detailBtn = event.target.closest("[data-detail]");
  if (detailBtn) {
    openRequestDetail(detailBtn.dataset.detail);
    return;
  }

  const actionBtn = event.target.closest("[data-action]");
  if (actionBtn) {
    handleRequestAction(actionBtn.dataset.id, actionBtn.dataset.action);
  }
});

$("#adminUserForm").addEventListener("submit", addAdminUser);
$("#adminUserTable").addEventListener("click", handleAdminTable);
$("#adminUserTable").addEventListener("change", handleAdminTable);
$("#saveSettingsBtn").addEventListener("click", () => {
  if (currentUser?.role !== "admin") return;

  const company = {
    name: $("#companyNameInput").value.trim(),
    taxCode: $("#companyTaxCodeInput").value.trim(),
    address: $("#companyAddressInput").value.trim()
  };
  if (!company.name || !company.taxCode || !company.address) {
    showToast("Vui lòng nhập đầy đủ thông tin doanh nghiệp.");
    return;
  }

  state.company = company;
  state.preferences = {
    budgetAlerts: $("#budgetAlertSetting").checked,
    receivableReminders: $("#receivableReminderSetting").checked
  };
  if (saveState()) {
    addLog("Quản trị viên cập nhật thông tin doanh nghiệp và cài đặt cảnh báo.", "admin");
    showToast("Đã lưu cài đặt doanh nghiệp.");
    renderApp();
  }
});

window.addEventListener("storage", (event) => {
  if (event.key === CONFIG.storageKey) {
    state = loadState();
    renderApp();
  }
});

renderApp();
setSection("dashboard");