/**
 * Compound Parking Management System
 * Full Front-end with LocalStorage backend simulation
 */

// ============================================================
// STATE
// ============================================================
var currentLang;
var isAdminSession;
var currentUser;

// ============================================================
// TRANSLATIONS
// ============================================================
const translations = {
  ar: {
    enterAccount: 'دخول لحسابك', viewPackages: 'عرض الباقات', heroBadge: 'نظام متكامل لإدارة المواقف',
    heroTitle: 'أفضل حل لإدارة مواقف الكومباوند', heroSubtitle: 'نظام احترافي لإدارة الاشتراكات، متابعة العملاء، وتحصيل الإيرادات اليومية بكل سهولة وأمان',
    clientsCount: '+50', clientsTrust: 'عميل يثق بنا', support247: 'دعم فني', secureSystem: 'نظام آمن',
    ourPackages: 'باقاتنا', choosePackage: 'اختر الباقة المناسبة لك', packagesDesc: 'باقات مرنة تناسب احتياجاتك',
    howItWorks: 'كيف تعمل', howItWorksTitle: 'ثلاث خطوات للبدء', howItWorksDesc: 'عملية بسيطة وسريعة',
    step1Title: 'اشترك معنا', step1Desc: 'تواصل مع خدمة العملاء واختر باقتك',
    step2Title: 'استلم بيانات الدخول', step2Desc: 'سيتم تزويدك برقم مستخدم وكلمة سر',
    step3Title: 'ادر موقفك بكل سهولة', step3Desc: 'سجل دخولك وتابع اشتراكك وبياناتك',
    systemName: 'نظام إدارة مواقف الكومباوند', noAccount: 'ليس لديك حساب؟',
    contactToSubscribe: 'تواصل معنا للاشتراك', footerText: '© 2026 جميع الحقوق محفوظة',
    signIn: 'تسجيل الدخول', signOut: 'تسجيل الخروج', userId: 'رقم المستخدم', password: 'كلمة السر',
    confirmPassword: 'تأكيد كلمة السر', home: 'الرئيسية', addNewClient: 'إضافة عميل', clients: 'العملاء',
    cashier: 'الكاشير', welcomeTitle: 'مرحباً بك في نظام إدارة المواقف', welcomeSubtitle: 'إدارة المواقف بكفاءة',
    totalClients: 'إجمالي العملاء', activeClients: 'نشط', expiredClients: 'منتهي', todayRevenue: 'وارد اليوم',
    monthly: 'شهري', monthlyDesc: '30 يوم موقف', threeMonths: '3 أشهر', threeMonthsDesc: '90 يوم موقف',
    sixMonths: '6 أشهر', sixMonthsDesc: '180 يوم موقف', yearly: 'سنوي', yearlyDesc: '365 يوم موقف',
    bestValue: 'الأفضل قيمة', oneVehicle: 'مركبة واحدة', '247Access': 'دخول 24/7', security: 'حراسة أمنية',
    save: 'وفر 100 ج.م', save2: 'وفر 300 ج.م', save3: 'وفر 800 ج.م',
    contactTitle: 'خدمة العملاء', contactDesc: 'للاشتراك أو التجديد أو أي استفسار، يرجى التواصل معنا:',
    addNewClientTitle: 'إضافة عميل جديد', addNewClientSubtitle: 'تسجيل اشتراك موقف جديد',
    fullName: 'الاسم الكامل *', carDetails: 'نوع السيارة (الموديل) *', licensePlate: 'رقم اللوحة *',
    primaryPhone: 'رقم الهاتف الأساسي *', secondaryPhone: 'هاتف آخر (للطوارئ)',
    subscriptionPackage: 'باقة الاشتراك *', selectPackage: '-- اختر الباقة --',
    monthlyOpt: 'شهري - 300 ج.م', threeMonthsOpt: '3 أشهر - 800 ج.م', sixMonthsOpt: '6 أشهر - 1500 ج.م',
    yearlyOpt: 'سنوي - 2800 ج.م', userIdGen: 'رقم المستخدم', generateId: 'توليد رقم',
    autoExpiry: 'تاريخ الانتهاء (تلقائي)', amountPaid: 'المبلغ المدفوع', saveClient: 'حفظ العميل',
    reset: 'إعادة تعيين', passwordMismatch: 'كلمة السر غير متطابقة!',
    clientsTitle: 'إدارة العملاء', clientsSubtitle: 'عرض وإدارة جميع العملاء المسجلين',
    refreshStatus: 'تحديث الحالة', no: '#', name: 'الاسم', car: 'السيارة', license: 'اللوحة',
    phone: 'الهاتف', userIdCol: 'رقم المستخدم', package: 'الباقة', amount: 'المبلغ',
    expiry: 'تاريخ الانتهاء', status: 'الحالة', actions: 'الإجراءات',
    active: 'نشط', expired: 'منتهي', noClients: 'لا يوجد عملاء مسجلين بعد.',
    cashierTitle: 'الكاشير والإيرادات', cashierSubtitle: 'تتبع الإيرادات اليومية',
    todayDate: 'اليوم', totalRevenue: 'إجمالي الإيرادات اليوم', transactions: 'المعاملات',
    clientName: 'اسم العميل', date: 'التاريخ', type: 'النوع', newSubscription: 'اشتراك جديد',
    renewal: 'تجديد', noRevenue: 'لا يوجد معاملات اليوم.',
    expiredSubMessage: 'نظام اشتراكك انتهى، يرجى التواصل مع خدمة العملاء على الرقم 01551096854 لتجديد الاشتراك',
    signInError: 'رقم المستخدم أو كلمة السر غير صحيحة',
    clientSaved: 'تم حفظ العميل بنجاح', clientDeleted: 'تم حذف العميل', clientUpdated: 'تم تحديث بيانات العميل',
    idGenerated: 'تم توليد رقم المستخدم', userIdRequired: 'يرجى توليد رقم المستخدم أولاً',
    fillAllFields: 'يرجى ملء جميع الحقول المطلوبة', confirmDelete: 'هل أنت متأكد من حذف هذا العميل؟',
    cancel: 'إلغاء', delete: 'حذف', renew: 'تجديد', renewSub: 'تجديد الاشتراك',
    renewConfirm: 'هل تريد تجديد اشتراك هذا العميل؟', renewSuccess: 'تم تجديد الاشتراك بنجاح',
    adminWelcome: 'لوحة تحكم الإدارة', adminSubtitle: 'إدارة النظام والعملاء والإيرادات',
    expiredSubs: 'منتهية', settings: 'الإعدادات',
    expiredSubsTitle: 'الاشتراكات المنتهية', expiredSubsSubtitle: 'عرض وإدارة الاشتراكات التي انتهت مدتها',
    noExpired: 'لا يوجد اشتراكات منتهية. كل العملاء نشطون!',
    settingsTitle: 'إعدادات النظام', settingsSubtitle: 'تخصيص إعدادات النظام العامة',
    generalSettings: 'الإعدادات العامة', contactPhone: 'رقم خدمة العملاء',
    parkingName: 'اسم الكومباوند', monthlyPrice: 'سعر الاشتراك الشهري (EGP)',
    threeMonthPrice: 'سعر 3 أشهر (EGP)', sixMonthPrice: 'سعر 6 أشهر (EGP)',
    yearlyPrice: 'سعر السنة (EGP)', saveSettings: 'حفظ الإعدادات', systemInfo: 'معلومات النظام',
    settingsSaved: 'تم حفظ الإعدادات بنجاح', editClient: 'تعديل بيانات العميل',
    saveChanges: 'حفظ التغييرات', chooseRenewPackage: 'اختر مدة التجديد',
    newExpiryDate: 'تاريخ الانتهاء الجديد', amountToPay: 'المبلغ المطلوب',
    confirmRenew: 'تأكيد التجديد', renewSubscription: 'تجديد الاشتراك',
    welcomeBack: 'مرحباً بعودتك', clientDashboardDesc: 'هذه هي تفاصيل اشتراكك الحالي',
    subDetails: 'تفاصيل الاشتراك', startDate: 'تاريخ البدء',
    contactForRenew: 'للتجديد أو أي استفسار، يرجى التواصل مع خدمة العملاء:',
    adminPanel: 'لوحة التحكم', adminLoginDesc: 'يرجى إدخال كلمة سر الإدارة للدخول إلى لوحة التحكم',
    adminPassword: 'كلمة سر الإدارة', adminLoginError: 'كلمة السر غير صحيحة!',
    enterPanel: 'دخول إلى لوحة التحكم',
  },
  en: {
    enterAccount: 'Enter Your Account', viewPackages: 'View Packages', heroBadge: 'Integrated Parking Management System',
    heroTitle: 'The Best Solution for Compound Parking Management', heroSubtitle: 'A professional system for managing subscriptions, tracking clients, and collecting daily revenue with ease and security',
    clientsCount: '+50', clientsTrust: 'Clients Trust Us', support247: '24/7 Support', secureSystem: 'Secure System',
    ourPackages: 'Our Packages', choosePackage: 'Choose Your Package', packagesDesc: 'Flexible packages that suit your needs',
    howItWorks: 'How It Works', howItWorksTitle: 'Three Steps to Start', howItWorksDesc: 'Simple and quick process',
    step1Title: 'Subscribe', step1Desc: 'Contact customer service and choose your package',
    step2Title: 'Get Credentials', step2Desc: 'You will receive a User ID and Password',
    step3Title: 'Manage Easily', step3Desc: 'Login and manage your subscription and data',
    systemName: 'Compound Parking Management', noAccount: "Don't have an account?",
    contactToSubscribe: 'Contact us to subscribe', footerText: '© 2026 All Rights Reserved.',
    signIn: 'Sign In', signOut: 'Sign Out', userId: 'User ID', password: 'Password',
    confirmPassword: 'Confirm Password', home: 'Home', addNewClient: 'Add Client', clients: 'Clients',
    cashier: 'Cashier', welcomeTitle: 'Welcome to Parking Management', welcomeSubtitle: 'Manage your parking efficiently',
    totalClients: 'Total Clients', activeClients: 'Active', expiredClients: 'Expired', todayRevenue: "Today's Revenue",
    monthly: 'Monthly', monthlyDesc: '30 days parking', threeMonths: '3 Months', threeMonthsDesc: '90 days parking',
    sixMonths: '6 Months', sixMonthsDesc: '180 days parking', yearly: 'Yearly', yearlyDesc: '365 days parking',
    bestValue: 'Best Value', oneVehicle: '1 Vehicle', '247Access': '24/7 Access', security: 'Security Guarded',
    save: 'Save 100 EGP', save2: 'Save 300 EGP', save3: 'Save 800 EGP',
    contactTitle: 'Customer Service', contactDesc: 'For subscription, renewal, or any inquiries, please contact us:',
    addNewClientTitle: 'Add New Client', addNewClientSubtitle: 'Register a new parking subscription',
    fullName: 'Full Name *', carDetails: 'Car Details (Make & Model) *', licensePlate: 'License Plate *',
    primaryPhone: 'Primary Phone *', secondaryPhone: 'Secondary Phone (Emergency)',
    subscriptionPackage: 'Subscription Package *', selectPackage: '-- Select Package --',
    monthlyOpt: 'Monthly - 300 EGP', threeMonthsOpt: '3 Months - 800 EGP', sixMonthsOpt: '6 Months - 1500 EGP',
    yearlyOpt: 'Yearly - 2800 EGP', userIdGen: 'User ID', generateId: 'Generate ID',
    autoExpiry: 'Expiration Date (auto)', amountPaid: 'Amount Paid', saveClient: 'Save Client',
    reset: 'Reset', passwordMismatch: 'Passwords do not match!',
    clientsTitle: 'Clients Management', clientsSubtitle: 'View and manage all registered clients',
    refreshStatus: 'Refresh Status', no: '#', name: 'Name', car: 'Car', license: 'Plate',
    phone: 'Phone', userIdCol: 'User ID', package: 'Package', amount: 'Amount',
    expiry: 'Expiry', status: 'Status', actions: 'Actions',
    active: 'Active', expired: 'Expired', noClients: 'No clients registered yet.',
    cashierTitle: 'Cashier & Revenue', cashierSubtitle: 'Track daily revenue',
    todayDate: 'Today', totalRevenue: 'Total Revenue Today', transactions: 'Transactions',
    clientName: 'Client Name', date: 'Date', type: 'Type', newSubscription: 'New Subscription',
    renewal: 'Renewal', noRevenue: 'No transactions today.',
    expiredSubMessage: 'Your subscription has expired. Please renew via 01551096854',
    signInError: 'Invalid User ID or Password',
    clientSaved: 'Client saved successfully', clientDeleted: 'Client deleted', clientUpdated: 'Client data updated',
    idGenerated: 'User ID generated', userIdRequired: 'Please generate a User ID first',
    fillAllFields: 'Please fill all required fields', confirmDelete: 'Are you sure you want to delete this client?',
    cancel: 'Cancel', delete: 'Delete', renew: 'Renew', renewSub: 'Renew Subscription',
    renewConfirm: "Do you want to renew this client's subscription?", renewSuccess: 'Subscription renewed successfully',
    adminWelcome: 'Admin Dashboard', adminSubtitle: 'Manage system, clients, and revenue',
    expiredSubs: 'Expired', settings: 'Settings',
    expiredSubsTitle: 'Expired Subscriptions', expiredSubsSubtitle: 'View and manage expired subscriptions',
    noExpired: 'No expired subscriptions. All clients are active!',
    settingsTitle: 'System Settings', settingsSubtitle: 'Customize general system settings',
    generalSettings: 'General Settings', contactPhone: 'Customer Service Phone',
    parkingName: 'Compound Name', monthlyPrice: 'Monthly Price (EGP)',
    threeMonthPrice: '3 Months Price (EGP)', sixMonthPrice: '6 Months Price (EGP)',
    yearlyPrice: 'Yearly Price (EGP)', saveSettings: 'Save Settings', systemInfo: 'System Info',
    settingsSaved: 'Settings saved successfully', editClient: 'Edit Client Data',
    saveChanges: 'Save Changes', chooseRenewPackage: 'Choose Renewal Duration',
    newExpiryDate: 'New Expiry Date', amountToPay: 'Amount Due',
    confirmRenew: 'Confirm Renewal', renewSubscription: 'Renew Subscription',
    welcomeBack: 'Welcome Back', clientDashboardDesc: 'Here are your current subscription details',
    subDetails: 'Subscription Details', startDate: 'Start Date',
    contactForRenew: 'For renewal or inquiries, please contact customer service:',
    adminPanel: 'Control Panel', adminLoginDesc: 'Please enter the admin password to access the control panel',
    adminPassword: 'Admin Password', adminLoginError: 'Incorrect password!',
    enterPanel: 'Enter Control Panel',
  },
};

// ============================================================
// STORAGE
// ============================================================
const Storage = {
  get(key, defaultValue) {
    try {
      const v = localStorage.getItem('parking_' + key);
      return v ? JSON.parse(v) : defaultValue;
    } catch (e) { return defaultValue; }
  },
  set(key, value) { localStorage.setItem('parking_' + key, JSON.stringify(value)); },
  getClients() { return this.get('clients', []); },
  setClients(c) { this.set('clients', c); },
  getRevenue() { return this.get('revenue', []); },
  setRevenue(r) { this.set('revenue', r); },
  getSettings() { return this.get('settings', { contactPhone: '01551096854', parkingName: 'Parking Compound', prices: { monthly: 300, '3months': 800, '6months': 1500, yearly: 2800 } }); },
  setSettings(s) { this.set('settings', s); },
  getCurrentUser() { return this.get('currentUser', null); },
  setCurrentUser(u) { this.set('currentUser', u); },
  clearCurrentUser() { localStorage.removeItem('parking_currentUser'); },
  getLanguage() { return this.get('language', 'ar'); },
  setLanguage(l) { this.set('language', l); },
};

// ============================================================
// PACKAGES
// ============================================================
const packages = {
  monthly: { label: { ar: 'شهري', en: 'Monthly' }, days: 30, price: 300 },
  '3months': { label: { ar: '3 أشهر', en: '3 Months' }, days: 90, price: 800 },
  '6months': { label: { ar: '6 أشهر', en: '6 Months' }, days: 180, price: 1500 },
  yearly: { label: { ar: 'سنوي', en: 'Yearly' }, days: 365, price: 2800 },
};

// ============================================================
// LANGUAGE
// ============================================================
function t(key) { return translations[currentLang]?.[key] || key; }

function toggleLanguage() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  Storage.setLanguage(currentLang);
  applyLanguage();
}

function applyLanguage() {
  const html = document.documentElement;
  html.lang = currentLang;
  html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });

  document.getElementById('landingLangLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';
  document.getElementById('headerLangLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';
  document.getElementById('clientLangLabel').textContent = currentLang === 'ar' ? 'English' : 'العربية';

  renderClientsTable();
  renderRevenueTable();
  updateStats();
  updateSettingsInfo();
  document.querySelectorAll('.package-price .price').forEach((el, i) => {
    const prices = [300, 800, 1500, 2800];
    if (i < prices.length) el.textContent = prices[i];
  });
}

// ============================================================
// LANDING <-> SIGN IN
// ============================================================
function showSignIn() {
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('hidden');
  document.getElementById('signInPage').classList.add('active');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

function hideSignIn() {
  document.getElementById('signInPage').classList.remove('active');
  document.getElementById('signInPage').classList.add('hidden');
  document.getElementById('landingPage').classList.remove('hidden');
  document.getElementById('landingPage').classList.add('active');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

// ============================================================
// AUTHENTICATION
// ============================================================
function handleSignIn(e) {
  e.preventDefault();
  const userId = document.getElementById('signinUserId').value.trim();
  const password = document.getElementById('signinPassword').value.trim();
  const errorEl = document.getElementById('signinError');
  const errorMsg = document.getElementById('signinErrorMsg');

  // Admin login via sign-in page (backup path)
  if (userId.toLowerCase() === 'admin' && password === 'admin123') {
    errorEl.classList.add('hidden');
    isAdminSession = true;
    currentUser = { fullName: 'Admin', userId: 'admin' };
    Storage.setCurrentUser({ role: 'admin', fullName: 'Admin', userId: 'admin' });
    showAdminApp();
    return;
  }

  // Client login
  checkExpiredSubscriptions();
  const clients = Storage.getClients();
  const client = clients.find(c => c.userId === userId && c.password === password);

  if (!client) {
    errorEl.classList.remove('hidden');
    errorMsg.textContent = t('signInError');
    return;
  }

  const isExpired = client.status === 'expired' || new Date(client.expirationDate) < new Date();
  if (isExpired) {
    if (client.status !== 'expired') { client.status = 'expired'; Storage.setClients(clients); }
    errorEl.classList.remove('hidden');
    errorMsg.textContent = t('expiredSubMessage');
    return;
  }

  errorEl.classList.add('hidden');
  isAdminSession = false;
  currentUser = client;
  Storage.setCurrentUser({ role: 'client', ...client });
  showClientApp(client);
}

// ============================================================
// ADMIN LOGIN (separate modal)
// ============================================================
function showAdminLogin() {
  var modal = document.getElementById('adminLoginModal');
  modal.classList.remove('hidden');
  modal.style.display = 'flex';
  document.getElementById('adminPasswordInput').value = '';
  document.getElementById('adminLoginError').classList.add('hidden');
  setTimeout(function() { document.getElementById('adminPasswordInput').focus(); }, 100);
}

function closeAdminLogin() {
  var modal = document.getElementById('adminLoginModal');
  modal.classList.add('hidden');
  modal.style.display = '';
}

function handleAdminLogin(e) {
  e.preventDefault();
  var password = document.getElementById('adminPasswordInput').value.trim();
  if (password === 'admin123') {
    closeAdminLogin();
    localStorage.setItem('parking_adminSession', JSON.stringify({ loggedIn: true, time: Date.now() }));
    window.location.href = 'admin.html';
  } else {
    document.getElementById('adminLoginError').classList.remove('hidden');
    document.getElementById('adminPasswordInput').value = '';
    document.getElementById('adminPasswordInput').focus();
  }
}

// ============================================================
// ADMIN APP
// ============================================================
function showAdminApp() {
  hideAllApps();
  document.getElementById('appContainer').classList.remove('hidden');
  showPage('home');
  updateStats();
}

function adminSignOut() {
  isAdminSession = false;
  currentUser = null;
  Storage.clearCurrentUser();
  document.getElementById('appContainer').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('hidden');
  document.getElementById('signInPage').classList.add('active');
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

// ============================================================
// CLIENT APP
// ============================================================
function showClientApp(client) {
  hideAllApps();
  document.getElementById('clientApp').classList.remove('hidden');

  document.getElementById('clientWelcomeName').textContent = client.fullName;

  const formatDate = (iso) => {
    const d = new Date(iso);
    const opts = { year: 'numeric', month: 'long', day: 'numeric' };
    return d.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', opts);
  };

  document.getElementById('clientDisplayUserId').textContent = client.userId;
  document.getElementById('clientDisplayName').textContent = client.fullName;
  document.getElementById('clientDisplayCar').textContent = client.carDetails;
  document.getElementById('clientDisplayPlate').textContent = client.licensePlate;
  document.getElementById('clientDisplayPhone1').textContent = client.primaryPhone;
  document.getElementById('clientDisplayPhone2').textContent = client.secondaryPhone || '---';
  document.getElementById('clientDisplayPackage').textContent = packages[client.package]?.label[currentLang] || client.package;
  document.getElementById('clientDisplayAmount').textContent = client.amount + ' EGP';
  document.getElementById('clientDisplayStart').textContent = formatDate(client.startDate);
  document.getElementById('clientDisplayExpiry').textContent = formatDate(client.expirationDate);

  const statusBadge = document.getElementById('clientStatusBadge');
  const isActive = client.status === 'active' && new Date(client.expirationDate) >= new Date();
  statusBadge.innerHTML = isActive
    ? `<span class="status-badge status-active"><i class="fas fa-check-circle"></i> ${t('active')}</span>`
    : `<span class="status-badge status-expired"><i class="fas fa-exclamation-circle"></i> ${t('expired')}</span>`;
}

function clientSignOut() {
  currentUser = null;
  Storage.clearCurrentUser();
  document.getElementById('clientApp').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('hidden');
  document.getElementById('signInPage').classList.add('active');
  document.getElementById('landingPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('signinForm').reset();
  document.getElementById('signinError').classList.add('hidden');
}

// ============================================================
// CHECK AUTH ON LOAD
// ============================================================
function checkAuth() {
  const saved = Storage.getCurrentUser();
  if (saved) {
    if (saved.role === 'admin') {
      isAdminSession = true;
      currentUser = saved;
      showAdminApp();
      return;
    }
    if (saved.role === 'client') {
      checkExpiredSubscriptions();
      const clients = Storage.getClients();
      const client = clients.find(c => c.userId === saved.userId);
      if (client && client.status === 'active' && new Date(client.expirationDate) >= new Date()) {
        currentUser = client;
        showClientApp(client);
        return;
      }
      Storage.clearCurrentUser();
    }
  }
  // Show landing
  document.getElementById('landingPage').classList.remove('hidden');
  document.getElementById('landingPage').classList.add('active');
}

function hideAllApps() {
  document.getElementById('appContainer').classList.add('hidden');
  document.getElementById('clientApp').classList.add('hidden');
  document.getElementById('signInPage').classList.add('hidden');
  document.getElementById('signInPage').classList.remove('active');
  document.getElementById('landingPage').classList.add('hidden');
  document.getElementById('landingPage').classList.remove('active');
}

// ============================================================
// PAGE NAVIGATION (Admin)
// ============================================================
function showPage(page) {
  document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  const pageMap = { home: 'homePage', addClient: 'addClientPage', clients: 'clientsPage', expired: 'expiredPage', cashier: 'cashierPage', settings: 'settingsPage' };
  const el = document.getElementById(pageMap[page]);
  if (el) el.classList.add('active');

  const link = document.querySelector(`.nav-link[data-page="${page}"]`);
  if (link) link.classList.add('active');

  if (page === 'clients') { checkExpiredSubscriptions(); renderClientsTable(); }
  if (page === 'expired') { checkExpiredSubscriptions(); renderExpiredTable(); }
  if (page === 'cashier') renderRevenueTable();
  if (page === 'home') updateStats();
  if (page === 'settings') loadSettings();

  document.getElementById('appContainer').classList.remove('sidebar-open');
}

function toggleSidebar() {
  const app = document.getElementById('appContainer');
  if (window.innerWidth <= 768) app.classList.toggle('sidebar-open');
  else app.classList.toggle('sidebar-collapsed');
}

// ============================================================
// USER ID GENERATION
// ============================================================
function generateUserId() {
  const clients = Storage.getClients();
  let id;
  let attempts = 0;
  do {
    id = 'USR-' + Math.floor(10000 + Math.random() * 90000);
    attempts++;
    if (attempts > 1000) break;
  } while (clients.some(c => c.userId === id));
  document.getElementById('generatedUserId').value = id;
  showToast(t('idGenerated'), 'info');
  updatePackageDetails();
}

// ============================================================
// PACKAGE CALCULATIONS
// ============================================================
function updatePackageDetails() {
  const pkg = document.getElementById('clientPackage').value;
  const expiryInput = document.getElementById('expirationDate');
  const amountInput = document.getElementById('amountPaid');
  if (!pkg) { expiryInput.value = ''; amountInput.value = ''; return; }
  const pkgData = packages[pkg];
  if (!pkgData) return;
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + pkgData.days);
  expiryInput.value = expiryDate.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  amountInput.value = pkgData.price + ' EGP';
}

// ============================================================
// ADD CLIENT
// ============================================================
function handleAddClient(e) {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const car = document.getElementById('carDetails').value.trim();
  const plate = document.getElementById('licensePlate').value.trim();
  const phone1 = document.getElementById('primaryPhone').value.trim();
  const phone2 = document.getElementById('secondaryPhone').value.trim();
  const pkg = document.getElementById('clientPackage').value;
  const userId = document.getElementById('generatedUserId').value.trim();
  const password = document.getElementById('password').value;
  const confirmPass = document.getElementById('confirmPassword').value;

  if (!name || !car || !plate || !phone1 || !pkg || !userId || !password || !confirmPass) {
    showToast(t('fillAllFields'), 'error'); return;
  }
  if (!userId.startsWith('USR-')) { generateUserId(); showToast(t('userIdRequired'), 'error'); return; }
  if (password !== confirmPass) { document.getElementById('passwordError').classList.remove('hidden'); return; }
  document.getElementById('passwordError').classList.add('hidden');

  const clients = Storage.getClients();
  if (clients.some(c => c.userId === userId)) { showToast('User ID already exists.', 'error'); return; }

  const pkgData = packages[pkg];
  const startDate = new Date();
  const expiryDate = new Date(startDate);
  expiryDate.setDate(expiryDate.getDate() + pkgData.days);

  const newClient = {
    id: Date.now().toString(36) + Math.random().toString(36).substr(2, 5),
    fullName: name, carDetails: car, licensePlate: plate, primaryPhone: phone1, secondaryPhone: phone2,
    userId, password, package: pkg, amount: pkgData.price,
    startDate: startDate.toISOString(), expirationDate: expiryDate.toISOString(),
    status: 'active', createdAt: startDate.toISOString(),
  };

  clients.push(newClient);
  Storage.setClients(clients);

  const revenue = Storage.getRevenue();
  revenue.push({ id: newClient.id, clientName: name, userId, package: pkg, amount: pkgData.price, date: new Date().toISOString(), type: 'new' });
  Storage.setRevenue(revenue);

  showToast(t('clientSaved'), 'success');
  resetClientForm();
  updateStats();
}

function resetClientForm() {
  document.getElementById('addClientForm').reset();
  document.getElementById('generatedUserId').value = '';
  document.getElementById('expirationDate').value = '';
  document.getElementById('amountPaid').value = '';
  document.getElementById('passwordError').classList.add('hidden');
}

// ============================================================
// CLIENTS TABLE
// ============================================================
function renderClientsTable() {
  let clients = Storage.getClients();
  const search = document.getElementById('clientsSearch').value.trim().toLowerCase();
  if (search) clients = clients.filter(c => c.fullName.toLowerCase().includes(search) || c.userId.toLowerCase().includes(search) || c.primaryPhone.includes(search));

  const tbody = document.getElementById('clientsTableBody');
  const noMsg = document.getElementById('noClientsMsg');
  if (clients.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const pkgLabel = (p) => packages[p]?.label[currentLang] || p;

  tbody.innerHTML = clients.map((c, i) => {
    if (c.status === 'active' && new Date(c.expirationDate) < new Date()) c.status = 'expired';
    const sLabel = c.status === 'active' ? t('active') : t('expired');
    const sClass = c.status === 'active' ? 'status-active' : 'status-expired';
    const sIcon = c.status === 'active' ? 'fa-check-circle' : 'fa-exclamation-circle';
    return `<tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(c.fullName)}</strong></td>
      <td>${escHtml(c.carDetails)}<br><small>${escHtml(c.licensePlate)}</small></td>
      <td>${escHtml(c.primaryPhone)}${c.secondaryPhone ? '<br><small>'+escHtml(c.secondaryPhone)+'</small>' : ''}</td>
      <td><code>${escHtml(c.userId)}</code></td>
      <td>${pkgLabel(c.package)}</td>
      <td>${c.amount} EGP</td>
      <td>${fmt(c.expirationDate)}</td>
      <td><span class="status-badge ${sClass}"><i class="fas ${sIcon}"></i> ${sLabel}</span></td>
      <td>
        <div style="display:flex;gap:4px;">
          <button class="action-btn" onclick="openEditModal('${c.id}')" title="Edit"><i class="fas fa-edit"></i></button>
          <button class="action-btn renew" onclick="renewClient('${c.id}')" title="${t('renew')}"><i class="fas fa-sync-alt"></i></button>
          <button class="action-btn danger" onclick="deleteClient('${c.id}')" title="${t('delete')}"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
  }).join('');
  Storage.setClients(clients);
}

function escHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ============================================================
// CLIENT CRUD
// ============================================================
function deleteClient(id) {
  const client = Storage.getClients().find(c => c.id === id);
  if (!client || !confirm(t('confirmDelete')+' ('+client.fullName+')')) return;
  Storage.setClients(Storage.getClients().filter(c => c.id !== id));
  Storage.setRevenue(Storage.getRevenue().filter(r => r.id !== id));
  showToast(t('clientDeleted'), 'success');
  renderClientsTable();
  updateStats();
}

function renewClient(id) {
  const clients = Storage.getClients();
  const client = clients.find(c => c.id === id);
  if (!client || !confirm(t('renewConfirm')+' ('+client.fullName+')')) return;
  const pkgData = packages[client.package];
  if (!pkgData) return;
  const base = new Date(client.expirationDate) > new Date() ? new Date(client.expirationDate) : new Date();
  const ne = new Date(base);
  ne.setDate(ne.getDate() + pkgData.days);
  client.expirationDate = ne.toISOString();
  client.status = 'active';
  client.startDate = new Date().toISOString();
  Storage.setClients(clients);
  const rev = Storage.getRevenue();
  rev.push({ id: client.id, clientName: client.fullName, userId: client.userId, package: client.package, amount: pkgData.price, date: new Date().toISOString(), type: 'renewal' });
  Storage.setRevenue(rev);
  showToast(t('renewSuccess'), 'success');
  renderClientsTable();
  updateStats();
}

// ============================================================
// EDIT CLIENT MODAL
// ============================================================
function openEditModal(id) {
  const client = Storage.getClients().find(c => c.id === id);
  if (!client) return;
  document.getElementById('editClientId').value = id;
  document.getElementById('editName').value = client.fullName;
  document.getElementById('editCar').value = client.carDetails;
  document.getElementById('editPlate').value = client.licensePlate;
  document.getElementById('editPhone1').value = client.primaryPhone;
  document.getElementById('editPhone2').value = client.secondaryPhone || '';
  document.getElementById('editPassword').value = client.password;
  document.getElementById('editPackage').value = client.package;
  document.getElementById('editExpiry').value = new Date(client.expirationDate).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  document.getElementById('editModal').classList.remove('hidden');
}

function closeEditModal() {
  document.getElementById('editModal').classList.add('hidden');
}

function updateEditExpiry() {
  const pkg = document.getElementById('editPackage').value;
  const pkgData = packages[pkg];
  if (!pkgData) return;
  const ed = new Date();
  ed.setDate(ed.getDate() + pkgData.days);
  document.getElementById('editExpiry').value = ed.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function handleEditClient(e) {
  e.preventDefault();
  const id = document.getElementById('editClientId').value;
  const clients = Storage.getClients();
  const client = clients.find(c => c.id === id);
  if (!client) return;

  client.fullName = document.getElementById('editName').value.trim();
  client.carDetails = document.getElementById('editCar').value.trim();
  client.licensePlate = document.getElementById('editPlate').value.trim();
  client.primaryPhone = document.getElementById('editPhone1').value.trim();
  client.secondaryPhone = document.getElementById('editPhone2').value.trim();
  client.password = document.getElementById('editPassword').value.trim();
  const newPkg = document.getElementById('editPackage').value;
  if (newPkg !== client.package) {
    client.package = newPkg;
    client.amount = packages[newPkg].price;
    const ed = new Date();
    ed.setDate(ed.getDate() + packages[newPkg].days);
    client.expirationDate = ed.toISOString();
  }
  client.status = new Date(client.expirationDate) >= new Date() ? 'active' : 'expired';

  Storage.setClients(clients);
  closeEditModal();
  showToast(t('clientUpdated'), 'success');
  renderClientsTable();
  updateStats();
}

// ============================================================
// EXPIRED SUBSCRIPTIONS (Admin)
// ============================================================
function renderExpiredTable() {
  let clients = Storage.getClients().filter(c => c.status === 'expired' || new Date(c.expirationDate) < new Date());
  const search = document.getElementById('expiredSearch').value.trim().toLowerCase();
  if (search) clients = clients.filter(c => c.fullName.toLowerCase().includes(search) || c.userId.toLowerCase().includes(search));

  const tbody = document.getElementById('expiredTableBody');
  const noMsg = document.getElementById('noExpiredMsg');
  if (clients.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  const pkgLabel = (p) => packages[p]?.label[currentLang] || p;

  tbody.innerHTML = clients.map((c, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(c.fullName)}</strong></td>
      <td>${escHtml(c.carDetails)}<br><small>${escHtml(c.licensePlate)}</small></td>
      <td>${escHtml(c.primaryPhone)}</td>
      <td><code>${escHtml(c.userId)}</code></td>
      <td>${pkgLabel(c.package)}</td>
      <td>${c.amount} EGP</td>
      <td>${fmt(c.expirationDate)}</td>
      <td>
        <button class="btn btn-sm btn-success" onclick="openRenewModal('${c.id}')">
          <i class="fas fa-sync-alt"></i> ${t('renew')}
        </button>
      </td>
    </tr>
  `).join('');
}

// ============================================================
// RENEW EXPIRED MODAL
// ============================================================
function openRenewModal(id) {
  const client = Storage.getClients().find(c => c.id === id);
  if (!client) return;
  document.getElementById('renewClientId').value = id;
  document.getElementById('renewPackage').value = 'monthly';
  document.getElementById('renewClientInfo').innerHTML = `
    <p><strong>${t('name')}:</strong> ${escHtml(client.fullName)}</p>
    <p><strong>${t('userIdCol')}:</strong> ${escHtml(client.userId)}</p>
    <p><strong>${t('expiry')}:</strong> ${new Date(client.expirationDate).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
  `;
  updateRenewDetails();
  document.getElementById('renewExpiredModal').classList.remove('hidden');
}

function closeRenewModal() {
  document.getElementById('renewExpiredModal').classList.add('hidden');
}

function updateRenewDetails() {
  const pkg = document.getElementById('renewPackage').value;
  const pkgData = packages[pkg];
  if (!pkgData) return;
  const ed = new Date();
  ed.setDate(ed.getDate() + pkgData.days);
  document.getElementById('renewExpiryDisplay').value = ed.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  document.getElementById('renewAmountDisplay').value = pkgData.price + ' EGP';
}

function handleRenewExpired(e) {
  e.preventDefault();
  const id = document.getElementById('renewClientId').value;
  const pkg = document.getElementById('renewPackage').value;
  const pkgData = packages[pkg];
  if (!pkgData) return;

  const clients = Storage.getClients();
  const client = clients.find(c => c.id === id);
  if (!client) return;

  const ed = new Date();
  ed.setDate(ed.getDate() + pkgData.days);

  client.package = pkg;
  client.amount = pkgData.price;
  client.expirationDate = ed.toISOString();
  client.startDate = new Date().toISOString();
  client.status = 'active';

  Storage.setClients(clients);

  const rev = Storage.getRevenue();
  rev.push({ id: client.id, clientName: client.fullName, userId: client.userId, package: pkg, amount: pkgData.price, date: new Date().toISOString(), type: 'renewal' });
  Storage.setRevenue(rev);

  closeRenewModal();
  showToast(t('renewSuccess'), 'success');
  renderExpiredTable();
  renderClientsTable();
  updateStats();
}

// ============================================================
// CHECK EXPIRED
// ============================================================
function checkExpiredSubscriptions() {
  const clients = Storage.getClients();
  const now = new Date();
  let changed = false;
  clients.forEach(c => {
    if (c.status === 'active' && new Date(c.expirationDate) < now) { c.status = 'expired'; changed = true; }
  });
  if (changed) Storage.setClients(clients);
}

// ============================================================
// STATS
// ============================================================
function updateStats() {
  const clients = Storage.getClients();
  const now = new Date();
  clients.forEach(c => { if (c.status === 'active' && new Date(c.expirationDate) < now) c.status = 'expired'; });
  Storage.setClients(clients);

  const total = clients.length;
  const active = clients.filter(c => c.status === 'active').length;
  const expired = clients.filter(c => c.status === 'expired').length;

  const todayStr = new Date().toDateString();
  const todayRevenue = Storage.getRevenue().filter(r => new Date(r.date).toDateString() === todayStr).reduce((s, r) => s + r.amount, 0);

  document.getElementById('statTotalClients').textContent = total;
  document.getElementById('statActiveClients').textContent = active;
  document.getElementById('statExpiredClients').textContent = expired;
  document.getElementById('statTodayRevenue').textContent = todayRevenue + ' EGP';
}

// ============================================================
// REVENUE TABLE
// ============================================================
function renderRevenueTable() {
  const revenue = Storage.getRevenue();
  const todayStr = new Date().toDateString();
  const todayR = revenue.filter(r => new Date(r.date).toDateString() === todayStr);

  const tbody = document.getElementById('revenueTableBody');
  const noMsg = document.getElementById('noRevenueMsg');
  const totalEl = document.getElementById('todayTotalRevenue');
  const countEl = document.getElementById('todayTransactions');
  const dateEl = document.getElementById('todayDateDisplay');

  const now = new Date();
  dateEl.textContent = now.toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  totalEl.textContent = todayR.reduce((s, r) => s + r.amount, 0) + ' EGP';
  countEl.textContent = todayR.length;

  if (todayR.length === 0) { tbody.innerHTML = ''; noMsg.classList.remove('hidden'); return; }
  noMsg.classList.add('hidden');

  const fmt = (iso) => new Date(iso).toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  const pkgLabel = (p) => packages[p]?.label[currentLang] || p;

  tbody.innerHTML = todayR.map((r, i) => `
    <tr>
      <td>${i+1}</td>
      <td><strong>${escHtml(r.clientName)}</strong></td>
      <td><code>${escHtml(r.userId)}</code></td>
      <td>${pkgLabel(r.package)}</td>
      <td>${r.amount} EGP</td>
      <td>${fmt(r.date)}</td>
      <td><span class="status-badge status-active">${r.type === 'new' ? t('newSubscription') : t('renewal')}</span></td>
    </tr>
  `).join('');
}

// ============================================================
// SETTINGS
// ============================================================
function loadSettings() {
  const s = Storage.getSettings();
  document.getElementById('settingsContactPhone').value = s.contactPhone || '01551096854';
  document.getElementById('settingsParkingName').value = s.parkingName || 'Parking Compound';
  document.getElementById('settingsMonthlyPrice').value = s.prices?.monthly || 300;
  document.getElementById('settings3MonthPrice').value = s.prices?.['3months'] || 800;
  document.getElementById('settings6MonthPrice').value = s.prices?.['6months'] || 1500;
  document.getElementById('settingsYearlyPrice').value = s.prices?.yearly || 2800;
  updateSettingsInfo();
}

function handleSaveSettings(e) {
  e.preventDefault();
  const s = {
    contactPhone: document.getElementById('settingsContactPhone').value.trim(),
    parkingName: document.getElementById('settingsParkingName').value.trim(),
    prices: {
      monthly: parseInt(document.getElementById('settingsMonthlyPrice').value) || 300,
      '3months': parseInt(document.getElementById('settings3MonthPrice').value) || 800,
      '6months': parseInt(document.getElementById('settings6MonthPrice').value) || 1500,
      yearly: parseInt(document.getElementById('settingsYearlyPrice').value) || 2800,
    }
  };
  Storage.setSettings(s);

  // Update runtime packages
  packages.monthly.price = s.prices.monthly;
  packages['3months'].price = s.prices['3months'];
  packages['6months'].price = s.prices['6months'];
  packages.yearly.price = s.prices.yearly;

  showToast(t('settingsSaved'), 'success');
  updateSettingsInfo();
}

function updateSettingsInfo() {
  const clients = Storage.getClients();
  const total = clients.length;
  const active = clients.filter(c => c.status === 'active').length;
  const expired = clients.filter(c => c.status === 'expired').length;
  const allRevenue = Storage.getRevenue().reduce((s, r) => s + r.amount, 0);

  document.getElementById('settingsTotalRevenue').textContent = allRevenue + ' EGP';
  document.getElementById('settingsTotalClients').textContent = total;
  document.getElementById('settingsActiveClients').textContent = active;
  document.getElementById('settingsExpiredClients').textContent = expired;
}

// ============================================================
// TOAST
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', warning: 'fa-exclamation-triangle', info: 'fa-info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> ${message}`;
  container.appendChild(toast);
  setTimeout(() => { if (toast.parentNode) toast.remove(); }, 4000);
}

// ============================================================
// INIT
// ============================================================
function init() {
  currentLang = Storage.getLanguage();
  applyLanguage();
  checkAuth();
  setInterval(checkExpiredSubscriptions, 60000);
  console.log('Compound Parking Management System initialized.');
}

document.addEventListener('DOMContentLoaded', init);
