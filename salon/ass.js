const form = document.getElementById('bookingForm');
const message = document.getElementById('message');

// ⚠️ اینجا آدرس گوگل اسکریپت خودت رو بذار
const scriptURhttps:" https://salehhasani445-spec.github.io/docs/"; 

// تنظیم تاریخ امروز به شمسی به صورت خودکار
const todayJalali = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
document.getElementById('date').value = todayJalali;

function showMessage(text, type) {
  message.textContent = text;
  message.className = 'message ' + type;
  setTimeout(() => { message.className = 'message'; }, 4000);
}

form.addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  // چک کردن شماره موبایل
  if (!/^09\d{9}$/.test(phone)) {
    showMessage('شماره موبایل معتبر نیست. مثال: ۰۹۱۲۳۴۵۶۷۸۹', 'error');
    return;
  }

  // آماده‌سازی اطلاعات
  const formData = new FormData();
  formData.append('name', name);
  formData.append('phone', phone);
  formData.append('service', service);
  formData.append('date', date);
  formData.append('time', time);

  showMessage('در حال ثبت نوبت...', 'success');

  // ارسال به گوگل شیت
  fetch(scriptURL, { method: 'POST', body: formData })
    .then(response => response.json())
    .then(response => {
      if (response.result === "success") {
        showMessage('نوبت شما با موفقیت ثبت شد. ✅', 'success');
        form.reset(); 
        // بعد از خالی شدن فرم، دوباره تاریخ امروز رو توش بذار
        document.getElementById('date').value = todayJalali; 
      } else {
        showMessage('خطا در ثبت: ' + response.error, 'error');
      }
    })
    .catch(error => {
      showMessage('خطا در ارتباط با سرور. لطفاً دوباره تلاش کنید.', 'error');
      console.error('Error!', error.message);
    });
});