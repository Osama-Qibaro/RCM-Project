// قاعدة البيانات المحاكاة باستخدام localStorage
function initDatabase() {
    // المستخدمون (المرضى)
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            { id: 1, name: "محمد أحمد", email: "mohamed@gmail.com", phone: "0123456789", password: "123456", role: "patient", registerDate: "2023-01-15" },
            { id: 2, name: "أحمد خالد", email: "ahmed@gmail.com", phone: "0123456790", password: "123456", role: "patient", registerDate: "2023-02-20" },
            { id: 3, name: "سارة محمد", email: "sara@gmail.com", phone: "0123456791", password: "123456", role: "patient", registerDate: "2023-03-10" }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    
    // العيادات
    if (!localStorage.getItem('clinics')) {
        const defaultClinics = [
            { id: 1, name: "عيادة القلب", icon: "fas fa-heartbeat", description: "متخصصة في أمراض القلب والشرايين", location: "المستشفى التخصصي - الطابق الثالث" },
            { id: 2, name: "عيادة العيون", icon: "fas fa-eye", description: "متخصصة في أمراض العيون والجراحات", location: "المستشفى التخصصي - الطابق الثاني" },
            { id: 3, name: "عيادة الأسنان", icon: "fas fa-tooth", description: "متخصصة في علاج وتجميل الأسنان", location: "المستشفى التخصصي - الطابق الأول" },
            { id: 4, name: "عيادة الجلدية", icon: "fas fa-allergies", description: "متخصصة في الأمراض الجلدية والعلاجات", location: "المستشفى التخصصي - الطابق الرابع" },
            { id: 5, name: "عيادة الأطفال", icon: "fas fa-baby", description: "متخصصة في صحة وعلاج الأطفال", location: "المستشفى التخصصي - الطابق الأول" },
            { id: 6, name: "عيادة الباطنة", icon: "fas fa-stethoscope", description: "متخصصة في الأمراض الباطنية العامة", location: "المستشفى التخصصي - الطابق الثاني" }
        ];
        localStorage.setItem('clinics', JSON.stringify(defaultClinics));
    }
    
    // الأطباء
    if (!localStorage.getItem('doctors')) {
        const defaultDoctors = {
            1: [
                { 
                    id: 101, 
                    name: "د. أحمد محمد", 
                    specialty: "أمراض القلب", 
                    experience: "15 سنة", 
                    image: "fas fa-user-md",
                    availableDays: [0, 1, 2, 3, 4, 5], // يعمل كل أيام الأسبوع
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"],
                    room: "305"
                },
                { 
                    id: 102, 
                    name: "د. سارة الخالد", 
                    specialty: "قسطرة القلب", 
                    experience: "10 سنوات", 
                    image: "fas fa-user-md",
                    availableDays: [0, 2, 4], // الأحد، الثلاثاء، الخميس
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00"],
                    room: "306"
                }
            ],
            2: [
                { 
                    id: 201, 
                    name: "د. فاطمة أحمد", 
                    specialty: "جراحة العيون", 
                    experience: "12 سنة", 
                    image: "fas fa-user-md",
                    availableDays: [0, 3], // الأحد والأربعاء
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00"],
                    room: "205"
                }
            ],
            3: [
                { 
                    id: 301, 
                    name: "د. علي حسين", 
                    specialty: "تقويم الأسنان", 
                    experience: "14 سنة", 
                    image: "fas fa-user-md",
                    availableDays: [2, 5], // الثلاثاء والجمعة
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00"],
                    room: "105"
                }
            ],
            4: [
                { 
                    id: 401, 
                    name: "د. ماجد القحطاني", 
                    specialty: "الأمراض الجلدية", 
                    experience: "11 سنة", 
                    image: "fas fa-user-md",
                    availableDays: [1, 4], // الإثنين والخميس
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00"],
                    room: "405"
                }
            ],
            5: [
                { 
                    id: 501, 
                    name: "د. ياسر فاروق", 
                    specialty: "طب الأطفال", 
                    experience: "16 سنة", 
                    image: "fas fa-user-md",
                    availableDays: [0, 3], // الأحد والأربعاء
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00"],
                    room: "105"
                }
            ],
            6: [
                { 
                    id: 601, 
                    name: "د. وليد ناصر", 
                    specialty: "الباطنية العامة", 
                    experience: "18 سنة", 
                    image: "fas fa-user-md",
                    availableDays: [2, 5], // الثلاثاء والجمعة
                    workingHours: ["09:00", "10:00", "11:00", "12:00", "13:00"],
                    room: "205"
                }
            ]
        };
        localStorage.setItem('doctors', JSON.stringify(defaultDoctors));
    }
    
    // المواعيد
    if (!localStorage.getItem('appointments')) {
        const defaultAppointments = [
            { 
                id: 1, 
                patientId: 1, 
                patientName: "محمد أحمد", 
                doctorId: 101, 
                doctorName: "د. أحمد محمد", 
                clinicId: 1, 
                clinicName: "عيادة القلب", 
                date: "2023-10-15", 
                time: "10:00", 
                status: "مؤكد",
                bookingNumber: "MB-2023-001",
                patientAge: "35",
                patientCity: "الرياض",
                chronicDiseases: "no",
                diseaseDetails: "",
                allergies: "",
                currentMedications: ""
            }
        ];
        localStorage.setItem('appointments', JSON.stringify(defaultAppointments));
    }
}

// البيانات
let clinics = [];
let doctors = {};
let users = [];
let appointments = [];

// المتغيرات العامة
let selectedClinic = null;
let selectedDoctor = null;
let selectedDate = null;
let selectedTime = null;
let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let currentUser = null;
let showExtendedCalendar = false;
let selectedPatientInfo = {
    age: "",
    city: "",
    chronicDiseases: "",
    diseaseDetails: "",
    allergies: "",
    currentMedications: ""
};

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة قاعدة البيانات
    initDatabase();
    
    // تحميل البيانات
    loadData();
    
    // التحقق من حالة تسجيل الدخول
    checkLoginStatus();
    
    // إعداد المستمعين للأحداث
    setupEventListeners();
});

// تحميل البيانات من localStorage
function loadData() {
    clinics = JSON.parse(localStorage.getItem('clinics')) || [];
    doctors = JSON.parse(localStorage.getItem('doctors')) || {};
    users = JSON.parse(localStorage.getItem('users')) || [];
    appointments = JSON.parse(localStorage.getItem('appointments')) || [];
}

// حفظ البيانات إلى localStorage
function saveData() {
    localStorage.setItem('clinics', JSON.stringify(clinics));
    localStorage.setItem('doctors', JSON.stringify(doctors));
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('appointments', JSON.stringify(appointments));
}

// التحقق من حالة تسجيل الدخول
function checkLoginStatus() {
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    
    if (loggedInUser) {
        currentUser = loggedInUser;
        showMainApp();
    } else {
        showLoginPage();
    }
}

// عرض صفحة تسجيل الدخول
function showLoginPage() {
    document.getElementById('loginPage').style.display = 'block';
    document.getElementById('mainApp').style.display = 'none';
}

// عرض التطبيق الرئيسي
function showMainApp() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainApp').style.display = 'block';
    
    // تحديث واجهة المستخدم
    document.getElementById('userGreeting').textContent = `مرحباً، ${currentUser.name}`;
    
    // تعبئة العيادات
    renderClinics();
    
    // جلب مواعيد المستخدم من الخادم (أو من localStorage كنسخة احتياطية)
    fetchMyAppointments().then(() => renderUserAppointments());
    
    // إظهار قسم العيادات
    showSection('clinics-section');
    updateProgressBar(1);
}

// تعبئة العيادات
function renderClinics() {
    const clinicsGrid = document.getElementById('clinicsGrid');
    clinicsGrid.innerHTML = '';
    
    clinics.forEach(clinic => {
        const clinicCard = document.createElement('div');
        clinicCard.className = 'clinic-card';
        clinicCard.innerHTML = `
            <div class="clinic-img">
                <i class="${clinic.icon}"></i>
            </div>
            <div class="clinic-info">
                <h3>${clinic.name}</h3>
                <p>${clinic.description}</p>
                <p><i class="fas fa-map-marker-alt"></i> ${clinic.location}</p>
            </div>
        `;
        
        clinicCard.addEventListener('click', () => selectClinic(clinic));
        clinicsGrid.appendChild(clinicCard);
    });
}

// اختيار عيادة
function selectClinic(clinic) {
    selectedClinic = clinic;
    document.getElementById('selectedClinicName').textContent = clinic.name;
    renderDoctors(clinic.id);
    showSection('doctors-section');
    updateProgressBar(2);
}

// تعبئة الأطباء
function renderDoctors(clinicId) {
    const doctorsGrid = document.getElementById('doctorsGrid');
    doctorsGrid.innerHTML = '';
    
    const clinicDoctors = doctors[clinicId] || [];
    
    clinicDoctors.forEach(doctor => {
        const doctorCard = document.createElement('div');
        doctorCard.className = 'doctor-card';
        doctorCard.innerHTML = `
            <div class="doctor-img">
                <i class="${doctor.image}"></i>
            </div>
            <div class="doctor-info">
                <h3>${doctor.name}</h3>
                <p>${doctor.specialty}</p>
                <p>خبرة: ${doctor.experience}</p>
                <p><i class="fas fa-door-open"></i> غرفة ${doctor.room}</p>
            </div>
        `;
        
        doctorCard.addEventListener('click', () => selectDoctor(doctor));
        doctorsGrid.appendChild(doctorCard);
    });
}

// اختيار طبيب
function selectDoctor(doctor) {
    selectedDoctor = doctor;
    document.getElementById('selectedDoctorName').textContent = doctor.name;
    showSection('appointment-section');
    updateProgressBar(3);
    renderCalendar(); // إعادة رسم التقويم بناءً على أيام عمل الطبيب
}

// إعداد التقويم
function renderCalendar() {
    const calendarDates = document.getElementById('calendarDates');
    const currentMonthElement = document.getElementById('currentMonth');
    
    // أسماء الأشهر والأيام
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const dayNames = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
    
    currentMonthElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    
    // إضافة أسماء الأيام
    calendarDates.innerHTML = '';
    dayNames.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        calendarDates.appendChild(dayElement);
    });
    
    // الحصول على أول يوم من الشهر
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    
    // الحصول على عدد أيام الشهر
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    
    // إضافة فراغات للأيام السابقة
    for (let i = 0; i < firstDay; i++) {
        const emptyElement = document.createElement('div');
        emptyElement.className = 'calendar-date';
        calendarDates.appendChild(emptyElement);
    }
    
    // إضافة أيام الشهر
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let day = 1; day <= daysInMonth; day++) {
        const dateElement = document.createElement('div');
        dateElement.className = 'calendar-date';
        dateElement.textContent = day;
        
        const currentDate = new Date(currentYear, currentMonth, day);
        currentDate.setHours(0, 0, 0, 0);
        const dayOfWeek = currentDate.getDay();
        
        // التحقق مما إذا كان الطبيب يعمل في هذا اليوم
        let isDoctorAvailable = false;
        if (selectedDoctor && selectedDoctor.availableDays.includes(dayOfWeek)) {
            isDoctorAvailable = true;
        }
        
        // تعطيل التواريخ السابقة والأيام التي لا يعمل فيها الطبيب
        if (currentDate < today || !isDoctorAvailable) {
            dateElement.classList.add('disabled');
        } else {
            dateElement.addEventListener('click', () => selectDate(day));
            
            // تمييز اليوم الحالي
            const todayDate = new Date();
            if (currentDate.getDate() === todayDate.getDate() && 
                currentDate.getMonth() === todayDate.getMonth() && 
                currentDate.getFullYear() === todayDate.getFullYear()) {
                dateElement.style.border = "2px solid #4caf50";
            }
        }
        
        calendarDates.appendChild(dateElement);
    }
}

// عرض الـ 30 يومًا القادمة
function renderNext30Days() {
    const calendarDates = document.getElementById('calendarDates');
    const currentMonthElement = document.getElementById('currentMonth');
    
    // أسماء الأشهر والأيام
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const dayNames = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
    
    currentMonthElement.textContent = "الـ 30 يوم القادمة";
    
    // إضافة أسماء الأيام
    calendarDates.innerHTML = '';
    dayNames.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        dayElement.textContent = day;
        calendarDates.appendChild(dayElement);
    });
    
    // تاريخ اليوم
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // حساب عدد الأيام التي يجب إظهارها قبل اليوم الأول من الفترة
    const firstDayOfGrid = new Date(today);
    firstDayOfGrid.setDate(today.getDate() - today.getDay());
    
    // إضافة الأيام السابقة لملء الصف الأول
    for (let i = 0; i < today.getDay(); i++) {
        const prevDate = new Date(firstDayOfGrid);
        prevDate.setDate(firstDayOfGrid.getDate() + i);
        
        const dateElement = document.createElement('div');
        dateElement.className = 'calendar-date disabled other-month';
        dateElement.textContent = prevDate.getDate();
        calendarDates.appendChild(dateElement);
    }
    
    // إضافة الـ 30 يومًا القادمة
    for (let i = 0; i < 30; i++) {
        const currentDate = new Date(today);
        currentDate.setDate(today.getDate() + i);
        currentDate.setHours(0, 0, 0, 0);
        
        const dayOfWeek = currentDate.getDay();
        const day = currentDate.getDate();
        
        const dateElement = document.createElement('div');
        dateElement.className = 'calendar-date';
        dateElement.textContent = day;
        
        // التحقق مما إذا كان الطبيب يعمل في هذا اليوم
        let isDoctorAvailable = false;
        if (selectedDoctor && selectedDoctor.availableDays.includes(dayOfWeek)) {
            isDoctorAvailable = true;
        }
        
        if (!isDoctorAvailable) {
            dateElement.classList.add('disabled');
        } else {
            dateElement.addEventListener('click', () => selectDateFromExtended(day, currentDate.getMonth(), currentDate.getFullYear()));
            
            // تمييز اليوم الحالي
            if (i === 0) {
                dateElement.style.border = "2px solid #4caf50";
            }
        }
        
        calendarDates.appendChild(dateElement);
    }
    
    // إضافة أيام إضافية لملء الصف الأخير
    const totalCells = 42; // 7 أيام × 6 صفوف
    const cellsUsed = today.getDay() + 30;
    const cellsNeeded = totalCells - cellsUsed;
    
    for (let i = 0; i < cellsNeeded; i++) {
        const nextDate = new Date(today);
        nextDate.setDate(today.getDate() + 30 + i);
        
        const dateElement = document.createElement('div');
        dateElement.className = 'calendar-date disabled other-month';
        dateElement.textContent = nextDate.getDate();
        calendarDates.appendChild(dateElement);
    }
    
    showExtendedCalendar = true;
}

// اختيار تاريخ من التقويم الموسع
function selectDateFromExtended(day, month, year) {
    selectedDate = new Date(year, month, day);
    
    // إزالة التحديد من جميع التواريخ
    document.querySelectorAll('.calendar-date').forEach(date => {
        date.classList.remove('selected');
    });
    
    // إضافة التحديد للتاريخ المختار
    const dates = document.querySelectorAll('.calendar-date');
    dates.forEach((date, index) => {
        if (parseInt(date.textContent) === day && !date.classList.contains('disabled') && !date.classList.contains('other-month')) {
            // التحقق من أن التاريخ المحدد هو بالفعل التاريخ الصحيح
            date.classList.add('selected');
        }
    });
    
    // تحديث عرض التاريخ المختار
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    
    const dayName = dayNames[selectedDate.getDay()];
    const monthName = monthNames[selectedDate.getMonth()];
    
    document.getElementById('selectedDateDisplay').textContent = `${dayName} ${day} ${monthName} ${selectedDate.getFullYear()}`;
    
    // توليد الأوقات المتاحة
    generateTimeSlots();
}

// اختيار تاريخ
function selectDate(day) {
    selectedDate = new Date(currentYear, currentMonth, day);
    
    // إزالة التحديد من جميع التواريخ
    document.querySelectorAll('.calendar-date').forEach(date => {
        date.classList.remove('selected');
    });
    
    // إضافة التحديد للتاريخ المختار
    const dates = document.querySelectorAll('.calendar-date');
    dates.forEach((date, index) => {
        if (date.textContent == day && !date.classList.contains('disabled')) {
            date.classList.add('selected');
        }
    });
    
    // تحديث عرض التاريخ المختار
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    
    const dayName = dayNames[selectedDate.getDay()];
    const monthName = monthNames[selectedDate.getMonth()];
    
    document.getElementById('selectedDateDisplay').textContent = `${dayName} ${day} ${monthName} ${selectedDate.getFullYear()}`;
    
    // توليد الأوقات المتاحة
    generateTimeSlots();
}

// توليد الأوقات المتاحة
function generateTimeSlots() {
    const timeSlotsGrid = document.getElementById('timeSlotsGrid');
    timeSlotsGrid.innerHTML = '';
    
    if (!selectedDoctor) return;
    
    // إخفاء رسالة الخطأ
    document.getElementById('appointmentError').style.display = 'none';
    
    // التحقق من أن التاريخ المحدد ليس فارغًا
    if (!selectedDate) {
        timeSlotsGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 20px;">الرجاء اختيار تاريخ أولاً</p>';
        return;
    }
    
    // توليد الأوقات المتاحة للطبيب
    selectedDoctor.workingHours.forEach(time => {
        const timeSlot = document.createElement('div');
        timeSlot.className = 'time-slot';
        timeSlot.textContent = time;
        
        // التحقق مما إذا كان الموعد محجوزاً مسبقاً
        const isBooked = appointments.some(app => 
            app.doctorId === selectedDoctor.id && 
            app.date === formatDate(selectedDate) && 
            app.time === time
        );
        
        if (isBooked) {
            timeSlot.classList.add('disabled');
        } else {
            timeSlot.addEventListener('click', () => selectTime(time, timeSlot));
        }
        
        timeSlotsGrid.appendChild(timeSlot);
    });
    
    // إذا لم يكن هناك أوقات متاحة
    if (timeSlotsGrid.children.length === 0) {
        timeSlotsGrid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 20px;">لا توجد أوقات متاحة في هذا اليوم</p>';
    }
}

// تنسيق التاريخ
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// اختيار الوقت
function selectTime(time, timeSlotElement) {
    selectedTime = time;
    
    // إزالة التحديد من جميع الأوقات
    document.querySelectorAll('.time-slot').forEach(slot => {
        slot.classList.remove('selected');
    });
    
    // إضافة التحديد للوقت المختار
    timeSlotElement.classList.add('selected');
    
    // تمكين زر تأكيد الموعد
    document.getElementById('confirmTimeBtn').disabled = false;
}

// تعبئة مواعيد المستخدم
function renderUserAppointments() {
    const appointmentsList = document.getElementById('appointmentsList');
    appointmentsList.innerHTML = '';
    
    const userAppointments = appointments.filter(app => app.patientId === currentUser.id);
    
    if (userAppointments.length === 0) {
        appointmentsList.innerHTML = '<p style="text-align: center; padding: 20px;">لا توجد مواعيد محجوزة</p>';
        return;
    }
    
    userAppointments.forEach(appointment => {
        const appointmentCard = document.createElement('div');
        appointmentCard.className = 'confirmation-details';
        appointmentCard.innerHTML = `
            <div class="confirmation-header">
                <h2>موعد طبي</h2>
                <p>رقم الحجز: ${appointment.bookingNumber}</p>
            </div>
            <div class="confirmation-body">
                <div class="confirmation-section">
                    <h3>معلومات العيادة والطبيب</h3>
                    <div class="confirmation-item">
                        <div class="confirmation-label">العيادة:</div>
                        <div class="confirmation-value">${appointment.clinicName}</div>
                    </div>
                    <div class="confirmation-item">
                        <div class="confirmation-label">الطبيب:</div>
                        <div class="confirmation-value">${appointment.doctorName}</div>
                    </div>
                </div>
                <div class="confirmation-section">
                    <h3>تفاصيل الموعد</h3>
                    <div class="confirmation-item">
                        <div class="confirmation-label">التاريخ:</div>
                        <div class="confirmation-value">${formatArabicDate(appointment.date)}</div>
                    </div>
                    <div class="confirmation-item">
                        <div class="confirmation-label">الوقت:</div>
                        <div class="confirmation-value">${appointment.time}</div>
                    </div>
                    <div class="confirmation-item">
                        <div class="confirmation-label">الحالة:</div>
                        <div class="confirmation-value">${appointment.status}</div>
                    </div>
                </div>
            </div>
            <div class="confirmation-actions">
                <button class="btn btn-secondary cancel-appointment" data-id="${appointment.id}">إلغاء الموعد</button>
            </div>
        `;
        
        appointmentsList.appendChild(appointmentCard);
    });
    
    // إضافة مستمعي الأحداث لأزرار الإلغاء
    document.querySelectorAll('.cancel-appointment').forEach(button => {
        button.addEventListener('click', function() {
            const appointmentId = parseInt(this.getAttribute('data-id'));
            cancelAppointment(appointmentId);
        });
    });
}

// تنسيق التاريخ بالعربية
function formatArabicDate(dateString) {
    const date = new Date(dateString);
    const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    
    const dayName = dayNames[date.getDay()];
    const day = date.getDate();
    const monthName = monthNames[date.getMonth()];
    const year = date.getFullYear();
    
    return `${dayName} ${day} ${monthName} ${year}`;
}

// إلغاء موعد
function cancelAppointment(appointmentId) {
    if (!confirm('هل أنت متأكد من إلغاء هذا الموعد؟')) return;

    const appt = appointments.find(a => a.id === appointmentId);

    // If appointment exists on server (has numeric id) and user logged in, try server delete
    if (appt && currentUser && currentUser.id) {
        fetch('api.php?action=deleteAppointment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ appointment_id: appointmentId })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                appointments = appointments.filter(app => app.id !== appointmentId);
                saveData();
                renderUserAppointments();
                alert('تم إلغاء الموعد بنجاح');
            } else {
                const msg = data.error || 'فشل إلغاء الموعد على الخادم';
                alert(msg);
            }
        })
        .catch(err => {
            console.warn('Delete API failed, falling back to local removal:', err);
            appointments = appointments.filter(app => app.id !== appointmentId);
            saveData();
            renderUserAppointments();
            alert('تم إلغاء الموعد محلياً (تعذر الاتصال بالخادم)');
        });
    } else {
        // Fallback local removal
        appointments = appointments.filter(app => app.id !== appointmentId);
        saveData();
        renderUserAppointments();
        alert('تم إلغاء الموعد بنجاح');
    }
}

// إعداد المستمعين للأحداث
function setupEventListeners() {
    // تسجيل الدخول للمريض
    document.getElementById('patientLoginForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('patientEmail').value;
        const password = document.getElementById('patientPassword').value;

        fetch("api.php?action=login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        })
        .then(res => {
            if (!res.ok) return res.json().then(err => Promise.reject(err));
            return res.json();
        })
        .then(user => {
            localStorage.setItem('loggedInUser', JSON.stringify(user));
            currentUser = user;
            const errEl = document.getElementById('patientLoginError');
            errEl.style.display = 'none';
            errEl.textContent = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
            showMainApp();
        })
        .catch(err => {
            const errEl = document.getElementById('patientLoginError');
            let msg = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
            try {
                if (err && typeof err === 'object' && err.error) msg = err.error;
            } catch (e) {}
            errEl.textContent = msg;
            errEl.style.display = 'block';
            console.error('Login error:', err);
        });
    });

    // تسجيل حساب جديد
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const phone = document.getElementById('registerPhone').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerConfirmPassword').value;

        if (password !== confirmPassword) {
            document.getElementById('registerError').style.display = 'block';
            document.getElementById('registerSuccess').style.display = 'none';
            return;
        }

        fetch("api.php?action=register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone, password })
        })
        .then(res => res.json())
        .then(data => {
            const regErrEl = document.getElementById('registerError');
            const regSuccessEl = document.getElementById('registerSuccess');
            if (data.success) {
                regSuccessEl.style.display = 'block';
                regErrEl.style.display = 'none';
                regErrEl.textContent = 'كلمة المرور غير متطابقة أو البريد الإلكتروني مستخدم مسبقاً';
                document.getElementById('registerForm').reset();
                setTimeout(showLoginForm, 2000);
            } else {
                let msg = 'حدث خطأ أثناء إنشاء الحساب';
                if (data.error) msg = data.error;
                regErrEl.textContent = msg;
                regErrEl.style.display = 'block';
                regSuccessEl.style.display = 'none';
            }
        })
        .catch(err => {
            alert('Server error');
            console.error('Register error:', err);
        });
    });
    
    // تبديل بين نماذج تسجيل الدخول والتسجيل
    document.getElementById('showRegisterForm').addEventListener('click', function(e) {
        e.preventDefault();
        showRegisterForm();
    });
    
    document.getElementById('showLoginForm').addEventListener('click', function(e) {
        e.preventDefault();
        showLoginForm();
    });
    
    // تسجيل الخروج
    document.getElementById('logoutBtn').addEventListener('click', function() {
        localStorage.removeItem('loggedInUser');
        showLoginPage();
    });
    
    // التنقل بين الأقسام
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            
            // تحديث شريط التقدم
            switch(sectionId) {
                case 'clinics-section':
                    updateProgressBar(1);
                    break;
                case 'doctors-section':
                    updateProgressBar(2);
                    break;
                case 'appointment-section':
                    updateProgressBar(3);
                    break;
                case 'patient-info-section':
                    updateProgressBar(4);
                    break;
                case 'confirmation-section':
                    updateProgressBar(5);
                    break;
            }
        });
    });
    
    // الأزرار في قسم الأطباء
    document.getElementById('backToClinicsBtn').addEventListener('click', function() {
        showSection('clinics-section');
        updateProgressBar(1);
    });
    
    // الأزرار في قسم المواعيد
    document.getElementById('backToDoctorsBtn').addEventListener('click', function() {
        showSection('doctors-section');
        updateProgressBar(2);
    });
    
    document.getElementById('confirmTimeBtn').addEventListener('click', function() {
        if (selectedDate && selectedTime) {
            showSection('patient-info-section');
            updateProgressBar(4);
        }
    });
    
    // أزرار الشهر السابق والتالي
    document.getElementById('prevMonthBtn').addEventListener('click', function() {
        if (showExtendedCalendar) {
            // في الوضع الموسع، نعود إلى عرض الشهر الحالي
            showExtendedCalendar = false;
            renderCalendar();
        } else {
            currentMonth--;
            if (currentMonth < 0) {
                currentMonth = 11;
                currentYear--;
            }
            renderCalendar();
        }
    });
    
    document.getElementById('nextMonthBtn').addEventListener('click', function() {
        if (showExtendedCalendar) {
            // في الوضع الموسع، نعود إلى عرض الشهر الحالي
            showExtendedCalendar = false;
            renderCalendar();
        } else {
            currentMonth++;
            if (currentMonth > 11) {
                currentMonth = 0;
                currentYear++;
            }
            renderCalendar();
        }
    });
    
    // أزرار عرض الـ 30 يوم القادمة والعودة للشهر الحالي
    document.getElementById('showNext30DaysBtn').addEventListener('click', function() {
        renderNext30Days();
    });
    
    document.getElementById('showCurrentMonthBtn').addEventListener('click', function() {
        showExtendedCalendar = false;
        renderCalendar();
    });
    
    // زر العودة من قسم المعلومات الصحية إلى قسم المواعيد
    document.getElementById('backToAppointmentInfoBtn').addEventListener('click', function() {
        showSection('appointment-section');
        updateProgressBar(3);
    });
    
    // زر متابعة من قسم المعلومات الصحية إلى قسم التأكيد
    document.getElementById('confirmPatientInfoBtn').addEventListener('click', function() {
        // التحقق من صحة البيانات
        const age = document.getElementById('patientAge').value;
        const city = document.getElementById('patientCity').value;
        const chronicDiseases = document.getElementById('chronicDiseases').value;
        
        if (!age || !city || !chronicDiseases) {
            document.getElementById('patientInfoError').style.display = 'block';
            return;
        }
        
        // إخفاء رسالة الخطأ
        document.getElementById('patientInfoError').style.display = 'none';
        
        // حفظ المعلومات الصحية
        selectedPatientInfo = {
            age: age,
            city: city,
            chronicDiseases: chronicDiseases,
            diseaseDetails: document.getElementById('diseaseDetails').value,
            allergies: document.getElementById('allergies').value,
            currentMedications: document.getElementById('currentMedications').value
        };
        
        // تحديث صفحة التأكيد بالمعلومات الجديدة
        updateConfirmationDetails();
        
        // الانتقال إلى قسم التأكيد
        showSection('confirmation-section');
        updateProgressBar(5);
    });
    
    // عند تغيير حقل الأمراض المزمنة
    document.getElementById('chronicDiseases').addEventListener('change', function() {
        const diseaseDetailsContainer = document.getElementById('diseaseDetailsContainer');
        if (this.value === 'yes') {
            diseaseDetailsContainer.style.display = 'block';
        } else {
            diseaseDetailsContainer.style.display = 'none';
        }
    });
    
    // الأزرار في قسم التأكيد
    document.getElementById('backToPatientInfoBtn').addEventListener('click', function() {
        showSection('patient-info-section');
        updateProgressBar(4);
    });
    
    document.getElementById('finalConfirmBtn').addEventListener('click', function() {
        saveAppointment()
        .then(result => {
            alert('تم تأكيد حجز الموعد بنجاح!');

            // إعادة تعيين المتغيرات
            selectedClinic = null;
            selectedDoctor = null;
            selectedDate = null;
            selectedTime = null;
            selectedPatientInfo = {
                age: "",
                city: "",
                chronicDiseases: "",
                diseaseDetails: "",
                allergies: "",
                currentMedications: ""
            };

            // إعادة تعيين النموذج
            document.getElementById('patientAge').value = '';
            document.getElementById('patientCity').value = '';
            document.getElementById('chronicDiseases').value = '';
            document.getElementById('diseaseDetails').value = '';
            document.getElementById('allergies').value = '';
            document.getElementById('currentMedications').value = '';
            document.getElementById('diseaseDetailsContainer').style.display = 'none';

            // العودة إلى قسم العيادات
            showSection('clinics-section');
            updateProgressBar(1);

            // تحديث قائمة المواعيد
            renderUserAppointments();
        })
        .catch(err => {
            alert('حدث خطأ أثناء حفظ الحجز. حاول مرة أخرى.');
            console.error('Save appointment failed:', err);
        });
    });
    
    document.getElementById('printConfirmationBtn').addEventListener('click', function() {
        window.print();
    });
}

// عرض نموذج تسجيل الدخول
function showLoginForm() {
    document.querySelectorAll('.login-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById('patientLoginForm').classList.add('active');
    
    document.getElementById('registerError').style.display = 'none';
    document.getElementById('registerSuccess').style.display = 'none';
}

// عرض نموذج التسجيل
function showRegisterForm() {
    document.querySelectorAll('.login-form').forEach(form => {
        form.classList.remove('active');
    });
    document.getElementById('registerForm').classList.add('active');
    
    document.getElementById('registerError').style.display = 'none';
    document.getElementById('registerSuccess').style.display = 'none';
}

// تحديث تفاصيل التأكيد
function updateConfirmationDetails() {
    if (!selectedClinic || !selectedDoctor || !selectedDate || !selectedTime) return;
    
    const monthNames = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
    const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
    
    const dayName = dayNames[selectedDate.getDay()];
    const monthName = monthNames[selectedDate.getMonth()];
    
    // إنشاء رقم حجز فريد
    const bookingNumber = `MB-${new Date().getFullYear()}-${String(appointments.length + 1).padStart(3, '0')}`;
    
    document.getElementById('bookingNumber').textContent = bookingNumber;
    document.getElementById('summaryClinic').textContent = selectedClinic.name;
    document.getElementById('summaryDoctor').textContent = selectedDoctor.name;
    document.getElementById('summarySpecialty').textContent = selectedDoctor.specialty;
    document.getElementById('summaryLocation').textContent = selectedClinic.location;
    document.getElementById('summaryDate').textContent = `${dayName} ${selectedDate.getDate()} ${monthName} ${selectedDate.getFullYear()}`;
    document.getElementById('summaryTime').textContent = selectedTime;
    document.getElementById('summaryRoom').textContent = selectedDoctor.room;
    
    // معلومات المريض
    document.getElementById('summaryPatientName').textContent = currentUser.name;
    document.getElementById('summaryEmail').textContent = currentUser.email;
    document.getElementById('summaryPhone').textContent = currentUser.phone;
    document.getElementById('summaryAge').textContent = selectedPatientInfo.age + " سنة";
    document.getElementById('summaryCity').textContent = selectedPatientInfo.city;
    
    // المعلومات الصحية
    document.getElementById('summaryChronicDiseases').textContent = selectedPatientInfo.chronicDiseases === 'yes' ? 'نعم' : 'لا';
    document.getElementById('summaryDiseaseDetails').textContent = selectedPatientInfo.diseaseDetails || 'لا يوجد';
    document.getElementById('summaryAllergies').textContent = selectedPatientInfo.allergies || 'لا يوجد';
    document.getElementById('summaryMedications').textContent = selectedPatientInfo.currentMedications || 'لا يوجد';
}

// حفظ الموعد
function saveAppointment() {
    if (!selectedDoctor || !selectedDate || !selectedTime) return Promise.reject('Missing appointment data');

    const payload = {
        patient_id: currentUser.id,
        doctor_id: selectedDoctor.id,
        clinic_id: selectedClinic.id,
        date: formatDate(selectedDate),
        time: selectedTime,
        age: selectedPatientInfo.age,
        city: selectedPatientInfo.city,
        chronicDiseases: selectedPatientInfo.chronicDiseases,
        diseaseDetails: selectedPatientInfo.diseaseDetails,
        allergies: selectedPatientInfo.allergies,
        currentMedications: selectedPatientInfo.currentMedications
    };

    return fetch('api.php?action=book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            // بعد الحجز على الخادم، جلب المواعيد المحدثة
            return fetchMyAppointments().then(() => data);
        } else {
            return Promise.reject(data.error || 'Booking failed');
        }
    })
    .catch(err => {
        // في حال فشل الاتصال بالخادم، نحتفظ بالموعد محلياً كنسخة احتياطية
        console.warn('Booking API failed, saving locally:', err);

        const newAppointment = {
            id: appointments.length > 0 ? Math.max(...appointments.map(a => a.id)) + 1 : 1,
            patientId: currentUser.id,
            patientName: currentUser.name,
            doctorId: selectedDoctor.id,
            doctorName: selectedDoctor.name,
            clinicId: selectedClinic.id,
            clinicName: selectedClinic.name,
            date: formatDate(selectedDate),
            time: selectedTime,
            status: "مؤكد",
            bookingNumber: `MB-${new Date().getFullYear()}-${String(appointments.length + 1).padStart(3, '0')}`,
            patientAge: selectedPatientInfo.age,
            patientCity: selectedPatientInfo.city,
            chronicDiseases: selectedPatientInfo.chronicDiseases,
            diseaseDetails: selectedPatientInfo.diseaseDetails,
            allergies: selectedPatientInfo.allergies,
            currentMedications: selectedPatientInfo.currentMedications
        };

        appointments.push(newAppointment);
        saveData();
        return Promise.resolve({ success: true, bookingNumber: newAppointment.bookingNumber });
    });
}

// عرض قسم معين
function showSection(sectionId) {
    // إخفاء جميع الأقسام
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active-section');
    });
    
    // إزالة النشاط من جميع روابط التنقل
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // إظهار القسم المطلوب
    document.getElementById(sectionId).classList.add('active-section');
    
    // إضافة النشاط لرابط التنقل المناسب
    const navLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
    if (navLink) {
        navLink.classList.add('active');
    }
}

// تحديث شريط التقدم
function updateProgressBar(step) {
    // إزالة النشاط من جميع الخطوات
    document.querySelectorAll('.progress-step').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    // تحديث الخطوات بناءً على الخطوة الحالية
    for (let i = 1; i <= step; i++) {
        const stepElement = document.getElementById(`step${i}`);
        if (i === step) {
            stepElement.classList.add('active');
        } else {
            stepElement.classList.add('completed');
        }
    }
}

// جلب مواعيد المستخدم من الخادم، والرجوع إلى localStorage إذا فشل
function fetchMyAppointments() {
    return new Promise((resolve) => {
        if (!currentUser || !currentUser.id) {
            appointments = JSON.parse(localStorage.getItem('appointments')) || [];
            resolve();
            return;
        }

        fetch(`api.php?action=myAppointments&user_id=${encodeURIComponent(currentUser.id)}`)
        .then(res => res.json())
        .then(data => {
            if (Array.isArray(data)) {
                appointments = data.map(a => ({
                    id: a.id || a.ID || 0,
                    patientId: a.patient_id || a.patientId || a.patientId,
                    patientName: a.patientName || a.patient_name || '',
                    doctorId: a.doctor_id || a.doctorId || a.doctorId,
                    doctorName: a.doctorName || a.doctor_name || a.doctorName,
                    clinicId: a.clinic_id || a.clinicId || a.clinicId,
                    clinicName: a.clinicName || a.clinic_name || a.clinicName,
                    date: a.date,
                    time: a.time,
                    status: a.status,
                    bookingNumber: a.booking_number || a.bookingNumber || '',
                    patientAge: a.patient_age || a.patientAge || '',
                    patientCity: a.patient_city || a.patientCity || '',
                    chronicDiseases: a.chronic_diseases || a.chronicDiseases || '',
                    diseaseDetails: a.disease_details || a.diseaseDetails || '',
                    allergies: a.allergies || '',
                    currentMedications: a.current_medications || a.currentMedications || ''
                }));
                saveData();
                resolve();
            } else {
                appointments = JSON.parse(localStorage.getItem('appointments')) || [];
                resolve();
            }
        })
        .catch(err => {
            console.warn('Could not fetch appointments from API, using localStorage:', err);
            appointments = JSON.parse(localStorage.getItem('appointments')) || [];
            resolve();
        });
    });
}