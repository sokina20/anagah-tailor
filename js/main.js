// ============================================================
// MAIN.JS - أناقة
// ============================================================

// ===== Mobile Menu =====
function toggleMobileMenu() {
    var menu = document.getElementById('mobile-menu');
    if (menu) {
        menu.classList.toggle('show');
    }
}

// ===== Close menu when clicking outside =====
document.addEventListener('click', function(event) {
    var menu = document.getElementById('mobile-menu');
    var toggle = document.querySelector('.btn-mobile');
    
    if (menu && menu.classList.contains('show')) {
        if (!menu.contains(event.target) && !toggle.contains(event.target)) {
            menu.classList.remove('show');
        }
    }
});

// ===== Smooth scroll for anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================================
// FORM VALIDATION - Contact Page
// ============================================================

function validateForm(event) {
    event.preventDefault();
    
    var name = document.getElementById('full_name');
    var email = document.getElementById('email');
    var phone = document.getElementById('phone');
    var subject = document.getElementById('subject');
    var message = document.getElementById('message');
    var isValid = true;
    
    // Reset errors
    document.querySelectorAll('.form-error').forEach(function(el) {
        el.style.display = 'none';
        el.classList.remove('show');
    });
    document.querySelectorAll('.form-control').forEach(function(el) {
        el.classList.remove('error');
    });
    
    // Validate name
    if (!name || !name.value.trim() || name.value.trim().length < 2) {
        showError('name-error', 'يرجى إدخال الاسم الكامل', name);
        isValid = false;
    }
    
    // Validate email
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !email.value.trim() || !emailRegex.test(email.value.trim())) {
        showError('email-error', 'يرجى إدخال بريد إلكتروني صحيح', email);
        isValid = false;
    }
    
    // Validate phone (optional but if filled must be valid)
    if (phone && phone.value.trim()) {
        var phoneRegex = /^05\d{8}$/;
        if (!phoneRegex.test(phone.value.trim())) {
            showError('phone-error', 'رقم الجوال يجب أن يكون 10 أرقام ويبدأ بـ 05', phone);
            isValid = false;
        }
    }
    
    // Validate subject
    if (!subject || !subject.value.trim()) {
        showError('subject-error', 'يرجى إدخال موضوع الرسالة', subject);
        isValid = false;
    }
    
    // Validate message
    if (!message || !message.value.trim() || message.value.trim().length < 10) {
        showError('message-error', 'يرجى كتابة رسالة لا تقل عن 10 أحرف', message);
        isValid = false;
    }
    
    if (isValid) {
        alert('✅ تم إرسال رسالتك بنجاح. سوف نتواصل معك قريباً.');
        document.getElementById('contact-form').reset();
    }
}

function showError(id, message, input) {
    var error = document.getElementById(id);
    if (error) {
        error.textContent = message;
        error.style.display = 'block';
        error.classList.add('show');
    }
    if (input) {
        input.classList.add('error');
    }
}

// ============================================================
// FORM VALIDATION - Booking Page
// ============================================================

function validateBooking(event) {
    event.preventDefault();
    
    var name = document.getElementById('customer_name');
    var phone = document.getElementById('customer_phone');
    var date = document.getElementById('appointment-date');
    var region = document.getElementById('region-select');
    var branch = document.getElementById('branch-select');
    var timeSelected = document.querySelector('.slot-btn.selected');
    var alertBox = document.getElementById('booking-alert');
    var alertText = document.getElementById('alert-text');
    var isValid = true;
    
    // Reset errors
    document.querySelectorAll('.form-error').forEach(function(el) {
        el.style.display = 'none';
        el.classList.remove('show');
    });
    document.querySelectorAll('.form-control').forEach(function(el) {
        el.classList.remove('error');
    });
    if (alertBox) {
        alertBox.classList.remove('show');
        alertBox.className = 'booking-alert error';
    }
    
    // Validate region
    if (!region || !region.value) {
        var regionError = document.getElementById('region-error');
        if (regionError) {
            regionError.style.display = 'block';
            regionError.classList.add('show');
        }
        if (region) region.classList.add('error');
        isValid = false;
    }
    
    // Validate branch
    if (!branch || !branch.value) {
        var branchError = document.getElementById('branch-error');
        if (branchError) {
            branchError.style.display = 'block';
            branchError.classList.add('show');
        }
        if (branch) branch.classList.add('error');
        isValid = false;
    }
    
    // Validate date
    if (!date || !date.value) {
        var dateError = document.getElementById('date-error');
        if (dateError) {
            dateError.style.display = 'block';
            dateError.classList.add('show');
        }
        if (date) date.classList.add('error');
        isValid = false;
    }
    
    // Validate time (for the new time picker)
    var hourInput = document.getElementById('hour-input');
    var minuteInput = document.getElementById('minute-input');
    var ampmSelect = document.getElementById('ampm-select');
    var timeError = document.getElementById('time-error');
    
    if (hourInput && minuteInput && ampmSelect) {
        var hour = parseInt(hourInput.value) || 0;
        var minute = parseInt(minuteInput.value) || 0;
        if (hour < 1 || hour > 12 || minute < 0 || minute > 59) {
            if (timeError) {
                timeError.style.display = 'block';
                timeError.classList.add('show');
            }
            isValid = false;
        } else {
            // Validate against current time for today
            var selectedDate = date ? date.value : '';
            var today = new Date().toISOString().split('T')[0];
            if (selectedDate === today) {
                var now = new Date();
                var ampm = ampmSelect.value;
                var hour24 = hour;
                if (ampm === 'PM' && hour !== 12) hour24 = hour + 12;
                if (ampm === 'AM' && hour === 12) hour24 = 0;
                var selectedTime = new Date();
                selectedTime.setHours(hour24, minute, 0);
                if (selectedTime < now) {
                    if (timeError) {
                        timeError.textContent = 'لا يمكن اختيار وقت في الماضي';
                        timeError.style.display = 'block';
                        timeError.classList.add('show');
                    }
                    isValid = false;
                }
            }
        }
    } else {
        // Fallback to old time slots
        if (!timeSelected) {
            var timeErrorOld = document.getElementById('time-error');
            if (timeErrorOld) {
                timeErrorOld.style.display = 'block';
                timeErrorOld.classList.add('show');
            }
            isValid = false;
        }
    }
    
    // Validate name
    if (!name || !name.value.trim() || name.value.trim().length < 2) {
        var nameError = document.getElementById('name-error');
        if (nameError) {
            nameError.style.display = 'block';
            nameError.classList.add('show');
        }
        if (name) name.classList.add('error');
        isValid = false;
    }
    
    // Validate phone
    var phoneRegex = /^05\d{8}$/;
    if (!phone || !phone.value.trim() || !phoneRegex.test(phone.value.trim())) {
        var phoneError = document.getElementById('phone-error');
        if (phoneError) {
            phoneError.style.display = 'block';
            phoneError.classList.add('show');
        }
        if (phone) phone.classList.add('error');
        isValid = false;
    }
    
    if (!isValid) {
        if (alertBox && alertText) {
            alertBox.className = 'booking-alert show error';
            alertText.textContent = 'يرجى مراجعة البيانات المطلوبة.';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
    }
    
    // Get selected time
    var selectedTime = '';
    if (hourInput && minuteInput && ampmSelect) {
        var h = String(parseInt(hourInput.value) || 9).padStart(2, '0');
        var m = String(parseInt(minuteInput.value) || 0).padStart(2, '0');
        var ampm = ampmSelect.value || 'AM';
        selectedTime = h + ':' + m + ' ' + ampm;
    } else if (timeSelected) {
        selectedTime = timeSelected.dataset.time || '';
    }
    
    // Success - collect data
    var bookingData = {
        region: region ? region.value : '',
        branch: branch ? branch.value : '',
        date: date ? date.value : '',
        time: selectedTime,
        customer: name ? name.value.trim() : '',
        phone: phone ? phone.value.trim() : '',
        email: document.getElementById('customer_email') ? document.getElementById('customer_email').value.trim() : '',
        notes: document.getElementById('customer_notes') ? document.getElementById('customer_notes').value.trim() : ''
    };
    
    console.log('📋 بيانات الحجز:', bookingData);
    console.log('🕐 الوقت المختار:', selectedTime);
    
    if (alertBox && alertText) {
        alertBox.className = 'booking-alert show success';
        alertText.textContent = '✅ تم تأكيد حجزك بنجاح! رقم الحجز: BK-' + Math.floor(1000 + Math.random() * 9000);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Disable submit
    var submitBtn = document.querySelector('.btn-submit');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'تم الحجز ✓';
    }
}

// ============================================================
// PHONE NUMBER FORMATTING
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    var phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(function(input) {
        input.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '');
        });
    });
});

// ============================================================
// TIME PICKER HELPERS (for booking page)
// ============================================================

function setupTimePicker() {
    var hourInput = document.getElementById('hour-input');
    var minuteInput = document.getElementById('minute-input');
    var ampmSelect = document.getElementById('ampm-select');
    var dateInput = document.getElementById('appointment-date');
    
    if (!hourInput || !minuteInput || !ampmSelect) return;
    
    // Set default time to current time rounded to nearest 30 min
    var now = new Date();
    var currentHour = now.getHours();
    var currentMinute = now.getMinutes();
    
    // Round to nearest 30 minutes
    var roundedMinute = Math.round(currentMinute / 30) * 30;
    if (roundedMinute === 60) {
        roundedMinute = 0;
        currentHour = (currentHour + 1) % 24;
    }
    
    var hour12 = currentHour % 12;
    if (hour12 === 0) hour12 = 12;
    var ampm = currentHour >= 12 ? 'PM' : 'AM';
    
    hourInput.value = String(hour12).padStart(2, '0');
    minuteInput.value = String(roundedMinute).padStart(2, '0');
    ampmSelect.value = ampm;
    
    // Validate hour input
    hourInput.addEventListener('change', function() {
        var val = parseInt(this.value);
        if (isNaN(val) || val < 1) this.value = 1;
        else if (val > 12) this.value = 12;
        else this.value = val;
    });
    
    // Validate minute input (step 5 minutes)
    minuteInput.addEventListener('change', function() {
        var val = parseInt(this.value);
        if (isNaN(val) || val < 0) this.value = 0;
        else if (val > 59) this.value = 59;
        else {
            var rounded = Math.round(val / 5) * 5;
            this.value = rounded > 59 ? 55 : rounded;
        }
    });
    
    // Prevent letters in number inputs
    document.querySelectorAll('input[type="number"]').forEach(function(input) {
        input.addEventListener('keydown', function(e) {
            if (e.key === 'e' || e.key === 'E' || e.key === '-' || e.key === '+') {
                e.preventDefault();
            }
        });
    });
}

// ============================================================
// INITIALIZE
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
    setupTimePicker();
    console.log('✨ أناقة - للفخامة عنوان ✨');
});