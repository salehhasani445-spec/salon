const form = document.getElementById('bookingForm');
const message = document.getElementById('message');
const dateInput = document.getElementById('date');
const timeSelect = document.getElementById('time');

// ⚠️ لینک جدیدی که بعد از Deploy مجدد از گوگل گرفتی رو اینجا بذار
const scriptURL = 'YOUR_NEW_SCRIPT_URL'; 

// تنظیم تاریخ امروز به شمسی
const todayJalali = new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
dateInput.value = todayJalali;

// 🌟 تابع جدید: چک کردن ساعت‌های خالی وقتی تاریخ عوض میشه
dateInput.addEventListener('change', function() {
    const selectedDate = this.value;
    
    // اول لیست ساعت‌ها رو به حالت اولیه برگردون
    const allOptions = timeSelect.querySelectorAll('option');
    allOptions.forEach(opt => {
        opt.disabled = false;
        opt.textContent = opt.textContent.replace(' (رزرو شده)', ''); // پاک کردن متن قبلی
    });

    if (!selectedDate) return;

    // درخواست به گوگل برای گرفتن ساعت‌های رزرو شده این تاریخ
    fetch(scriptURL + '?date=' + encodeURIComponent(selectedDate))
        .then(res => res.json())
        .then(data => {
            if (data.result === "success") {
                const bookedTimes = data.bookedTimes;
                
                // هر ساعتی که تو لیست رزرو شده‌ها بود رو غیرفعال کن
                allOptions.forEach(opt => {
                    if (bookedTimes.includes(opt.value)) {
                        opt.disabled = true;
                        opt.textContent = opt.value + ' (رزرو شده)';
                    }
                });
                
                // اگه ساعت انتخاب شده الان پره، انتخابش رو لغو کن
                if (timeSelect.options[timeSelect.selectedIndex].disabled) {
                    timeSelect.value = "";
                }
            }
        })
        .catch(err => console.log("خطا در گرفتن ساعت‌ها:", err));
});

// نمایش پیام
function showMessage(text, type) {
  message.textContent = text;
  message.className = 'message ' + type;
  setTimeout(() => { message.className = 'message'; }, 4000);
}

// ثبت نوبت
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date = dateInput.value;
  const time = timeSelect.value;

  if (!/^09\d{9}$/.test(phone)) {
    showMessage('شماره موبایل معتبر نیست.', 'error');
    return;
  }

  const formData = new FormData();
  formData.append('name', name);
  formData.append('phone', phone);
  formData.append('service', service);
  formData.append('date', date);
  formData.append('time', time);

  showMessage('در حال ثبت نوبت...', 'success');

  fetch(scriptURL, { method: 'POST', body: formData })
    .then(response => response.json())
    .then(response => {
      if (response.result === "success") {
        showMessage('نوبت شما با موفقیت ثبت شد. ✅', 'success');
        form.reset(); 
        dateInput.value = todayJalali; 
      } else {
        showMessage('خطا: ' + response.error, 'error');
      }
    })
    .catch(error => {
      showMessage('خطا در ارتباط با سرور.', 'error');
    });
});
