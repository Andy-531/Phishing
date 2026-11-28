const step1Section = document.getElementById("section-step-1");
const step2Section = document.getElementById("section-step-2");
const step3Section = document.getElementById("section-step-3");

const stepIndicators = [
  document.getElementById("step-indicator-1"),
  document.getElementById("step-indicator-2"),
  document.getElementById("step-indicator-3"),
];

const verifyForm = document.getElementById("verify-form");
const paymentForm = document.getElementById("payment-form");
const step1Error = document.getElementById("step1-error");
const step2Error = document.getElementById("step2-error");

const backBtn = document.getElementById("back-btn");
const resetBtn = document.getElementById("reset-btn");
const cardNumberInput = document.getElementById("card-number");

function goToStep(stepNumber) {
  step1Section.classList.toggle("hidden", stepNumber !== 1);
  step2Section.classList.toggle("hidden", stepNumber !== 2);
  step3Section.classList.toggle("hidden", stepNumber !== 3);

  stepIndicators.forEach((el, index) => {
    el.classList.toggle("active", index + 1 === stepNumber);
  });
}

// 步驟一表單驗證
verifyForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const plate = document.getElementById("plate-input").value.trim();
  const userId = document.getElementById("id-input").value.trim();

  if (plate.length < 4 || userId.length < 8) {
    step1Error.textContent = "請輸入有效的車牌號碼與身分證字號格式（模擬測試可隨意輸入）。";
    return;
  }

  step1Error.textContent = "";
  goToStep(2);
});

// 卡號自動每 4 碼加空格
cardNumberInput.addEventListener("input", (event) => {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
  event.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
});

// 步驟二表單驗證（純前端模擬，不傳送任何資料）
paymentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const rawCard = cardNumberInput.value.replace(/\s/g, "");
  const exp = document.getElementById("card-exp").value.trim();
  const cvv = document.getElementById("card-cvv").value.trim();

  if (rawCard.length < 12 || exp.length < 4 || cvv.length < 3) {
    step2Error.textContent = "請填寫完整的測試卡號、有效期限與末三碼。";
    return;
  }

  step2Error.textContent = "";
  goToStep(3);
});

backBtn.addEventListener("click", () => goToStep(1));

resetBtn.addEventListener("click", () => {
  verifyForm.reset();
  paymentForm.reset();
  step1Error.textContent = "";
  step2Error.textContent = "";
  goToStep(1);
});