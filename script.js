const form = document.getElementById("requestForm");
const message = document.getElementById("formMessage");
const statusBox = document.getElementById("statusBox");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("fullName") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const nationalId = String(data.get("nationalId") || "").trim();

  if (nationalId.length !== 10 || !/^\d{10}$/.test(nationalId)) {
    message.textContent = "کد ملی آزمایشی باید ۱۰ رقم باشد.";
    return;
  }

  message.textContent = "درخواست آزمایشی ثبت شد. در نسخه واقعی، درخواست برای مدیر ارسال می‌شود.";
  statusBox.textContent = "درخواست " + name + " ثبت شده و در وضعیت «در انتظار بررسی مدیر» است. (نمایشی)";
  form.reset();
});
