const initialBalance = 12450.75;
let currentBalance = initialBalance;

const form = document.getElementById("transferForm");
const clearButton = document.getElementById("clearButton");
const formMessage = document.getElementById("formMessage");
const balanceElement = document.getElementById("availableBalance");

const fields = {
  recipientName: document.getElementById("recipientName"),
  recipientDocument: document.getElementById("recipientDocument"),
  bankName: document.getElementById("bankName"),
  accountType: document.getElementById("accountType"),
  branchNumber: document.getElementById("branchNumber"),
  accountNumber: document.getElementById("accountNumber"),
  transferAmount: document.getElementById("transferAmount"),
  transferDescription: document.getElementById("transferDescription")
};

const summary = {
  recipient: document.getElementById("summaryRecipient"),
  bank: document.getElementById("summaryBank"),
  account: document.getElementById("summaryAccount"),
  amount: document.getElementById("summaryAmount")
};

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

function getDigits(value) {
  return value.replace(/\D/g, "");
}

function formatDocument(value) {
  const digits = getDigits(value).slice(0, 11);

  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function formatAmountInput(value) {
  const digits = getDigits(value);

  if (!digits) {
    return "";
  }

  return formatCurrency(Number(digits) / 100);
}

function parseAmount(value) {
  if (!value) {
    return 0;
  }

  const normalized = value
    .replace(/\s/g, "")
    .replace("R$", "")
    .replace(/\./g, "")
    .replace(",", ".");

  return Number(normalized) || 0;
}

function setMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle("is-success", isSuccess);
}

function clearValidationState() {
  Object.values(fields).forEach((field) => field.classList.remove("is-invalid"));
}

function updateSummary() {
  const accountTypeLabel = fields.accountType.options[fields.accountType.selectedIndex]?.text || "";
  const bankLabel = fields.bankName.value || "Não informado";
  const branch = fields.branchNumber.value.trim();
  const account = fields.accountNumber.value.trim();
  const amount = parseAmount(fields.transferAmount.value);

  summary.recipient.textContent = fields.recipientName.value.trim() || "Não informado";
  summary.bank.textContent = bankLabel;
  summary.account.textContent = branch && account
    ? `${accountTypeLabel || "Conta"} • Ag ${branch} / Cc ${account}`
    : "Não informado";
  summary.amount.textContent = amount > 0 ? formatCurrency(amount) : "R$ 0,00";
}

function validateForm() {
  clearValidationState();

  const errors = [];
  const recipientName = fields.recipientName.value.trim();
  const recipientDocument = getDigits(fields.recipientDocument.value);
  const bankName = fields.bankName.value;
  const accountType = fields.accountType.value;
  const branchNumber = getDigits(fields.branchNumber.value);
  const accountNumber = fields.accountNumber.value.trim();
  const transferAmount = parseAmount(fields.transferAmount.value);

  if (recipientName.length < 3) {
    errors.push("Informe o nome do favorecido com pelo menos 3 caracteres.");
    fields.recipientName.classList.add("is-invalid");
  }

  if (recipientDocument.length !== 11) {
    errors.push("Informe um CPF com 11 dígitos.");
    fields.recipientDocument.classList.add("is-invalid");
  }

  if (!bankName) {
    errors.push("Selecione o banco de destino.");
    fields.bankName.classList.add("is-invalid");
  }

  if (!accountType) {
    errors.push("Selecione o tipo de conta.");
    fields.accountType.classList.add("is-invalid");
  }

  if (branchNumber.length < 4) {
    errors.push("A agência deve ter pelo menos 4 dígitos.");
    fields.branchNumber.classList.add("is-invalid");
  }

  if (accountNumber.length < 5) {
    errors.push("Informe um número de conta válido.");
    fields.accountNumber.classList.add("is-invalid");
  }

  if (transferAmount <= 0) {
    errors.push("Informe um valor maior que zero.");
    fields.transferAmount.classList.add("is-invalid");
  }

  if (transferAmount > currentBalance) {
    errors.push("O valor informado é maior que o saldo disponível.");
    fields.transferAmount.classList.add("is-invalid");
  }

  return errors;
}

function resetForm(options = {}) {
  const { clearMessage = true } = options;

  form.reset();
  clearValidationState();

  if (clearMessage) {
    setMessage("");
  }

  updateSummary();
}

fields.recipientDocument.addEventListener("input", (event) => {
  event.target.value = formatDocument(event.target.value);
  updateSummary();
});

fields.transferAmount.addEventListener("input", (event) => {
  event.target.value = formatAmountInput(event.target.value);
  updateSummary();
});

[fields.recipientName, fields.bankName, fields.accountType, fields.branchNumber, fields.accountNumber]
  .forEach((field) => field.addEventListener("input", updateSummary));

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const errors = validateForm();

  if (errors.length > 0) {
    setMessage(errors[0]);
    return;
  }

  const transferAmount = parseAmount(fields.transferAmount.value);
  currentBalance -= transferAmount;
  balanceElement.textContent = formatCurrency(currentBalance);

  setMessage(
    `Transferência simulada com sucesso para ${fields.recipientName.value.trim()} no valor de ${formatCurrency(transferAmount)}.`,
    true
  );

  resetForm({ clearMessage: false });
});

clearButton.addEventListener("click", resetForm);

balanceElement.textContent = formatCurrency(currentBalance);
updateSummary();