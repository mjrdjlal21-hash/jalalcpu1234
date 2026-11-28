(() => {
  'use strict';

  const STORAGE_KEY = 'jalal-cpu-settings-v2';
  const defaults = { language: 'fa', theme: 'dark', accent: 'cyan', compact: false, motion: true };
  const allowed = {
    language: ['fa', 'en', 'az'],
    theme: ['dark', 'light', 'system'],
    accent: ['cyan', 'violet', 'green', 'orange']
  };

  const translations = {
    fa: {
      pageTitle: 'JALAL CPU | کارگاه دیجیتال', menuOpen: 'باز کردن منو', primaryNavigation: 'ناوبری اصلی', filterGroup: 'فیلتر پروژه‌ها', closeSettings: 'بستن تنظیمات', accentGroup: 'رنگ تأکیدی', backToTop: 'بازگشت به بالا', skip: 'رفتن به محتوای اصلی', brandTag: 'کارگاه دیجیتال من',
      navHome: 'خانه', navAbout: 'درباره', navProjects: 'پروژه‌ها', navFocus: 'حوزه‌ها', statusLabel: 'نسخه ۲ · آنلاین', settings: 'تنظیمات',
      heroEyebrow: 'از ایده تا اجرا', heroTitle: 'ایده‌ها را به تجربه‌های دیجیتال تبدیل می‌کنم.',
      heroDescription: 'به فضای JALAL CPU خوش آمدی؛ جایی برای ساختن، آزمایش‌کردن و یادگیری در دنیای وب، برنامه‌نویسی و الکترونیک.',
      exploreProjects: 'دیدن پروژه‌ها', moreAbout: 'بیشتر درباره من', heroMeta: 'ساخته‌شده با کنجکاوی، کد و خلاقیت', visualSubtitle: 'کارگاه دیجیتال در حال آماده‌سازی', workspaceReady: 'فضای کار آماده است', scrollHint: 'برای کشف بیشتر اسکرول کن',
      stripTitle: 'چیزهایی که اینجا می‌سازیم', aboutKicker: 'معرفی کوتاه', aboutTitle: 'یادگیری، با ساختن معنا پیدا می‌کند.',
      aboutLead: 'این وب‌سایت دفترچه‌ی دیجیتال پروژه‌ها و مسیر یادگیری من است؛ از اولین خط کد تا ایده‌هایی که کم‌کم واقعی می‌شوند.',
      aboutCardLabel: 'رویکرد من', aboutCardTitle: 'کنجکاو بمان. آزمایش کن. بهتر بساز.', aboutCardText: 'به‌جای حفظ‌کردن ابزارها، سعی می‌کنم با پروژه‌های واقعی یاد بگیرم؛ خطاها را پیدا کنم، راه‌حل بسازم و هر نسخه را از قبلی بهتر کنم.',
      aboutWebTitle: 'وب و طراحی', aboutWebText: 'ساخت رابط‌های سریع، واکنش‌گرا و قابل استفاده.', aboutCodeTitle: 'برنامه‌نویسی', aboutCodeText: 'تمرین منطق، حل مسئله و نوشتن کد تمیز.', aboutElectronicsTitle: 'الکترونیک', aboutElectronicsText: 'ترکیب کد و سخت‌افزار در نمونه‌های عملی.',
      projectsKicker: 'روی میز کار', projectsTitle: 'پروژه‌ها و آزمایش‌ها', projectsLead: 'نمونه‌هایی از چیزهایی که ساخته‌ام یا در حال توسعه‌شان هستم. این بخش با پیشرفت پروژه‌ها به‌روزرسانی می‌شود.',
      filterAll: 'همه', filterWeb: 'وب', filterCode: 'کدنویسی', filterHardware: 'سخت‌افزار', searchProjects: 'جست‌وجوی پروژه‌ها...',
      typeWeb: 'وب', typeCode: 'برنامه‌نویسی', typeHardware: 'الکترونیک', statusInProgress: 'در حال توسعه', statusLearning: 'تمرینی', statusPrototype: 'نمونه اولیه', statusPublished: 'منتشرشده',
      weatherTitle: 'Weather Station Pro', weatherText: 'داشبورد آب‌وهوا با نمایش اطلاعات، نمودارها و وضعیت کیفیت هوا.', cppTitle: 'C++ Learning Lab', cppText: 'تمرین برنامه‌نویسی، ساخت برنامه‌های کوچک و یادگیری قدم‌به‌قدم C++.',
      arduinoTitle: 'Arduino Smart Monitor', arduinoText: 'نمونه‌ی مانیتور هوشمند برای نمایش دما و رطوبت با نمایشگر LCD.', siteTitle: 'JALAL CPU Website', siteText: 'همین وب‌سایت؛ یک فضای شخصی با تنظیمات پوسته، زبان و نمایش واکنش‌گرا.',
      viewCode: 'مشاهده کد', viewProfile: 'پروفایل گیت‌هاب', noResults: 'پروژه‌ای با این عبارت پیدا نشد.', focusKicker: 'سه مسیر، یک هدف', focusTitle: 'ساختن چیزهایی که واقعاً کار می‌کنند.',
      focusText: 'از طراحی رابط کاربری تا منطق برنامه و اتصال قطعات الکترونیکی؛ هدف، تبدیل دانش به تجربه‌ی عملی است.', githubProfile: 'پروفایل GitHub', focusOneTitle: 'طراحی و توسعه وب', focusTwoTitle: 'منطق و برنامه‌نویسی', focusThreeTitle: 'الکترونیک خلاق',
      footerText: 'ساخته‌شده برای یادگیری، آزمایش و خلق‌کردن.', personalize: 'شخصی‌سازی', settingsIntro: 'ظاهر و زبان سایت را مطابق سلیقه‌ات تنظیم کن. انتخاب‌ها روی همین مرورگر ذخیره می‌شوند.',
      languageLabel: 'زبان سایت', themeLabel: 'حالت نمایش', themeDark: 'تیره', themeLight: 'روشن', themeSystem: 'هماهنگ با دستگاه', accentLabel: 'رنگ تأکیدی',
      compactLabel: 'نمای فشرده', compactHelp: 'فاصله‌های بخش‌ها کمتر شود', motionLabel: 'حرکت‌های رابط', motionHelp: 'انیمیشن‌ها و حرکت‌های تزئینی', resetSettings: 'بازنشانی تنظیمات', settingsSaveNote: 'تنظیمات به‌طور خودکار ذخیره می‌شوند.',
      settingsResetDone: 'تنظیمات به حالت اولیه برگشت.', copied: 'نشانی صفحه کپی شد.', copyFailed: 'کپی خودکار در این مرورگر پشتیبانی نمی‌شود.'
    },
    en: {
      pageTitle: 'JALAL CPU | Digital Workshop', menuOpen: 'Open navigation', primaryNavigation: 'Primary navigation', filterGroup: 'Filter projects', closeSettings: 'Close settings', accentGroup: 'Accent color', backToTop: 'Back to top', skip: 'Skip to main content', brandTag: 'MY DIGITAL WORKSHOP',
      navHome: 'Home', navAbout: 'About', navProjects: 'Projects', navFocus: 'Focus areas', statusLabel: 'VERSION 2 · LIVE', settings: 'Settings',
      heroEyebrow: 'FROM IDEA TO REALITY', heroTitle: 'Turning ideas into digital experiences.',
      heroDescription: 'Welcome to JALAL CPU — a place to build, experiment, and learn across the worlds of web development, programming, and electronics.',
      exploreProjects: 'Explore projects', moreAbout: 'More about me', heroMeta: 'Built with curiosity, code, and creativity', visualSubtitle: 'Digital workshop initializing', workspaceReady: 'Workspace ready', scrollHint: 'SCROLL TO EXPLORE',
      stripTitle: 'WHAT I BUILD HERE', aboutKicker: 'A LITTLE INTRODUCTION', aboutTitle: 'Learning becomes meaningful when you build.',
      aboutLead: 'This website is a digital notebook for my projects and learning journey — from the first line of code to ideas that slowly become real.',
      aboutCardLabel: 'MY APPROACH', aboutCardTitle: 'Stay curious. Experiment. Build better.', aboutCardText: 'Instead of just memorizing tools, I learn by making real projects: finding bugs, building solutions, and improving each version.',
      aboutWebTitle: 'Web & design', aboutWebText: 'Creating fast, responsive, and useful interfaces.', aboutCodeTitle: 'Programming', aboutCodeText: 'Practicing logic, problem-solving, and clean code.', aboutElectronicsTitle: 'Electronics', aboutElectronicsText: 'Combining code and hardware in practical prototypes.',
      projectsKicker: 'ON THE WORKBENCH', projectsTitle: 'Projects & experiments', projectsLead: 'A selection of things I have built or am currently developing. This section will grow as the projects evolve.',
      filterAll: 'All', filterWeb: 'Web', filterCode: 'Code', filterHardware: 'Hardware', searchProjects: 'Search projects...',
      typeWeb: 'WEB', typeCode: 'PROGRAMMING', typeHardware: 'ELECTRONICS', statusInProgress: 'IN PROGRESS', statusLearning: 'PRACTICE', statusPrototype: 'PROTOTYPE', statusPublished: 'PUBLISHED',
      weatherTitle: 'Weather Station Pro', weatherText: 'A weather dashboard for information, charts, and air-quality status.', cppTitle: 'C++ Learning Lab', cppText: 'Programming practice, small applications, and step-by-step C++ learning.',
      arduinoTitle: 'Arduino Smart Monitor', arduinoText: 'A smart monitor prototype for temperature and humidity with an LCD display.', siteTitle: 'JALAL CPU Website', siteText: 'This website: a personal space with theme, language, and responsive-layout settings.',
      viewCode: 'View source', viewProfile: 'GitHub profile', noResults: 'No projects match this search.', focusKicker: 'THREE PATHS, ONE GOAL', focusTitle: 'Building things that actually work.',
      focusText: 'From interface design to program logic and connected electronics, the goal is to turn knowledge into hands-on experience.', githubProfile: 'GitHub profile', focusOneTitle: 'Web design & development', focusTwoTitle: 'Logic & programming', focusThreeTitle: 'Creative electronics',
      footerText: 'Made for learning, experimenting, and creating.', personalize: 'PERSONALIZE', settingsIntro: 'Adjust the look and language of the site. Your choices are saved in this browser.',
      languageLabel: 'Website language', themeLabel: 'Appearance', themeDark: 'Dark', themeLight: 'Light', themeSystem: 'System default', accentLabel: 'Accent color',
      compactLabel: 'Compact layout', compactHelp: 'Reduce spacing between sections', motionLabel: 'Interface motion', motionHelp: 'Decorative animations and movement', resetSettings: 'Reset settings', settingsSaveNote: 'Settings are saved automatically.',
      settingsResetDone: 'Settings have been reset.', copied: 'Page address copied.', copyFailed: 'Automatic copying is not supported in this browser.'
    },
    az: {
      pageTitle: 'JALAL CPU | Rəqəmsal emalatxana', menuOpen: 'Naviqasiyanı aç', primaryNavigation: 'Əsas naviqasiya', filterGroup: 'Layihələri süzgəcdən keçir', closeSettings: 'Parametrləri bağla', accentGroup: 'Vurğu rəngi', backToTop: 'Yuxarı qayıt', skip: 'Əsas məzmuna keç', brandTag: 'MƏNİM RƏQƏMSAL EMALATXANAM',
      navHome: 'Ana səhifə', navAbout: 'Haqqında', navProjects: 'Layihələr', navFocus: 'İstiqamətlər', statusLabel: 'VERSİYA 2 · AKTİV', settings: 'Parametrlər',
      heroEyebrow: 'İDEYADAN İCRAYA', heroTitle: 'İdeyaları rəqəmsal təcrübələrə çevirirəm.',
      heroDescription: 'JALAL CPU məkanına xoş gəlmisən — veb, proqramlaşdırma və elektronika sahələrində qurmaq, sınaqdan keçirmək və öyrənmək üçün bir yer.',
      exploreProjects: 'Layihələrə bax', moreAbout: 'Mənim haqqımda', heroMeta: 'Maraq, kod və yaradıcılıqla hazırlanıb', visualSubtitle: 'Rəqəmsal emalatxana hazırlanır', workspaceReady: 'İş sahəsi hazırdır', scrollHint: 'KƏŞF ETMƏK ÜÇÜN AŞAĞI SÜRÜŞDÜR',
      stripTitle: 'BURADA NƏLƏR YARADIRAM', aboutKicker: 'QISA TƏQDİMAT', aboutTitle: 'Öyrənmək yaratdıqda məna qazanır.',
      aboutLead: 'Bu veb-sayt layihələrim və öyrənmə yolum üçün rəqəmsal qeydlər dəftəridir — ilk kod sətrindən tədricən reallaşan ideyalara qədər.',
      aboutCardLabel: 'MƏNİM YANAŞMAM', aboutCardTitle: 'Maraqlı qal. Sına. Daha yaxşı yarat.', aboutCardText: 'Alətləri sadəcə əzbərləmək əvəzinə, real layihələr hazırlayaraq öyrənirəm: xətaları tapır, həllər qurur və hər versiyanı təkmilləşdirirəm.',
      aboutWebTitle: 'Veb və dizayn', aboutWebText: 'Sürətli, uyğunlaşan və rahat interfeyslər hazırlamaq.', aboutCodeTitle: 'Proqramlaşdırma', aboutCodeText: 'Məntiq, problem həlli və səliqəli kod üzərində işləmək.', aboutElectronicsTitle: 'Elektronika', aboutElectronicsText: 'Praktik nümunələrdə kodu və avadanlığı birləşdirmək.',
      projectsKicker: 'İŞ MASASINDA', projectsTitle: 'Layihələr və təcrübələr', projectsLead: 'Hazırladığım və ya üzərində işlədiyim layihələrdən nümunələr. Layihələr inkişaf etdikcə bu bölmə yenilənəcək.',
      filterAll: 'Hamısı', filterWeb: 'Veb', filterCode: 'Kod', filterHardware: 'Avadanlıq', searchProjects: 'Layihələrdə axtar...',
      typeWeb: 'VEB', typeCode: 'PROQRAMLAŞDIRMA', typeHardware: 'ELEKTRONİKA', statusInProgress: 'İNKİŞAF EDİR', statusLearning: 'MƏŞQ', statusPrototype: 'İLK NÜMUNƏ', statusPublished: 'YAYIMLANIB',
      weatherTitle: 'Weather Station Pro', weatherText: 'Məlumat, qrafiklər və hava keyfiyyəti vəziyyəti üçün hava paneli.', cppTitle: 'C++ Learning Lab', cppText: 'Proqramlaşdırma məşqləri, kiçik proqramlar və addım-addım C++ öyrənilməsi.',
      arduinoTitle: 'Arduino Smart Monitor', arduinoText: 'LCD displey ilə temperatur və rütubəti göstərən ağıllı monitor nümunəsi.', siteTitle: 'JALAL CPU Website', siteText: 'Bu veb-sayt: mövzu, dil və uyğunlaşan görünüş parametrləri olan şəxsi məkan.',
      viewCode: 'Koda bax', viewProfile: 'GitHub profili', noResults: 'Bu axtarışa uyğun layihə tapılmadı.', focusKicker: 'ÜÇ İSTİQAMƏT, BİR MƏQSƏD', focusTitle: 'Həqiqətən işləyən şeylər yaratmaq.',
      focusText: 'İnterfeys dizaynından proqram məntiqinə və elektron komponentlərə qədər məqsəd bilikləri praktik təcrübəyə çevirməkdir.', githubProfile: 'GitHub profili', focusOneTitle: 'Veb dizayn və inkişaf', focusTwoTitle: 'Məntiq və proqramlaşdırma', focusThreeTitle: 'Yaradıcı elektronika',
      footerText: 'Öyrənmək, sınaqdan keçirmək və yaratmaq üçün hazırlanıb.', personalize: 'FƏRDİLƏŞDİRMƏ', settingsIntro: 'Saytın görünüşünü və dilini zövqünə uyğunlaşdır. Seçimlər bu brauzerdə saxlanılır.',
      languageLabel: 'Saytın dili', themeLabel: 'Görünüş', themeDark: 'Tünd', themeLight: 'Açıq', themeSystem: 'Cihazın ayarına uyğun', accentLabel: 'Vurğu rəngi',
      compactLabel: 'Yığcam görünüş', compactHelp: 'Bölmələr arasındakı məsafəni azalt', motionLabel: 'İnterfeys animasiyaları', motionHelp: 'Dekorativ animasiyalar və hərəkətlər', resetSettings: 'Parametrləri sıfırla', settingsSaveNote: 'Parametrlər avtomatik saxlanılır.',
      settingsResetDone: 'Parametrlər ilkin vəziyyətə qaytarıldı.', copied: 'Səhifənin ünvanı kopyalandı.', copyFailed: 'Bu brauzerdə avtomatik köçürmə dəstəklənmir.'
    }
  };

  const root = document.documentElement;
  const body = document.body;
  const languageSelect = document.getElementById('languageSelect');
  const themeSelect = document.getElementById('themeSelect');
  const accentButtons = [...document.querySelectorAll('[data-accent-choice]')];
  const compactToggle = document.getElementById('compactToggle');
  const motionToggle = document.getElementById('motionToggle');
  const settingsPanel = document.getElementById('settingsPanel');
  const settingsBackdrop = document.getElementById('settingsBackdrop');
  const settingsOpen = document.getElementById('settingsOpen');
  const settingsClose = document.getElementById('settingsClose');
  const menuToggle = document.getElementById('menuToggle');
  const primaryNav = document.getElementById('primaryNav');
  const projectSearch = document.getElementById('projectSearch');
  const projectCards = [...document.querySelectorAll('.project-card')];
  const filterButtons = [...document.querySelectorAll('.filter-button')];
  const noResults = document.getElementById('noResults');
  const toast = document.getElementById('toast');
  const backToTop = document.getElementById('backToTop');
  let activeFilter = 'all';
  let lastFocused = null;
  let toastTimer = null;
  let preferences = loadPreferences();

  function loadPreferences() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      const result = { ...defaults, ...(saved && typeof saved === 'object' ? saved : {}) };
      for (const key of Object.keys(allowed)) {
        if (!allowed[key].includes(result[key])) result[key] = defaults[key];
      }
      result.compact = Boolean(result.compact);
      result.motion = result.motion !== false;
      return result;
    } catch (_) {
      return { ...defaults };
    }
  }

  function savePreferences() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences)); }
    catch (_) { /* The site remains usable when storage is unavailable. */ }
  }

  function resolvedTheme() {
    if (preferences.theme !== 'system') return preferences.theme;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyPreferences() {
    root.dataset.theme = resolvedTheme();
    root.dataset.accent = preferences.accent;
    root.dataset.compact = String(preferences.compact);
    root.dataset.motion = preferences.motion ? 'on' : 'off';
    root.lang = preferences.language;
    root.dir = preferences.language === 'fa' ? 'rtl' : 'ltr';
    languageSelect.value = preferences.language;
    themeSelect.value = preferences.theme;
    compactToggle.checked = preferences.compact;
    motionToggle.checked = preferences.motion;
    accentButtons.forEach(button => {
      const selected = button.dataset.accentChoice === preferences.accent;
      button.classList.toggle('selected', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    translatePage();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolvedTheme() === 'dark' ? '#090f1d' : '#f4f7fb');
  }

  function translatePage() {
    const dictionary = translations[preferences.language] || translations.fa;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) element.textContent = dictionary[key];
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
      const key = element.dataset.i18nAriaLabel;
      if (dictionary[key]) element.setAttribute('aria-label', dictionary[key]);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.dataset.i18nPlaceholder;
      if (dictionary[key]) element.setAttribute('placeholder', dictionary[key]);
    });
    document.title = dictionary.pageTitle;
    document.querySelectorAll('.filter-button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === activeFilter)));
    if (document.documentElement.lang !== 'fa') {
      document.querySelectorAll('.project-card h3').forEach(title => { title.style.textAlign = 'left'; });
    } else {
      document.querySelectorAll('.project-card h3').forEach(title => { title.style.textAlign = 'start'; });
    }
  }

  function showToast(message) {
    if (!message) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 2600);
  }

  function openSettings() {
    lastFocused = document.activeElement;
    settingsBackdrop.hidden = false;
    settingsPanel.inert = false;
    settingsPanel.setAttribute('aria-hidden', 'false');
    settingsOpen.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => settingsPanel.classList.add('open'));
    settingsClose.focus();
    body.classList.add('settings-open');
  }

  function closeSettings() {
    settingsPanel.classList.remove('open');
    settingsPanel.setAttribute('aria-hidden', 'true');
    settingsPanel.inert = true;
    settingsOpen.setAttribute('aria-expanded', 'false');
    settingsBackdrop.hidden = true;
    body.classList.remove('settings-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function setPreference(key, value) {
    preferences[key] = value;
    savePreferences();
    applyPreferences();
  }

  function filterProjects() {
    const query = projectSearch.value.trim().toLocaleLowerCase(preferences.language);
    let visibleCount = 0;
    projectCards.forEach(card => {
      const categoryMatch = activeFilter === 'all' || card.dataset.category === activeFilter;
      const searchable = `${card.dataset.search || ''} ${card.textContent}`.toLocaleLowerCase(preferences.language);
      const queryMatch = !query || searchable.includes(query);
      const visible = categoryMatch && queryMatch;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    noResults.hidden = visibleCount !== 0;
  }

  function closeMobileMenu() {
    primaryNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  settingsOpen.addEventListener('click', openSettings);
  settingsClose.addEventListener('click', closeSettings);
  settingsBackdrop.addEventListener('click', closeSettings);
  languageSelect.addEventListener('change', event => { setPreference('language', event.target.value); filterProjects(); });
  themeSelect.addEventListener('change', event => setPreference('theme', event.target.value));
  accentButtons.forEach(button => button.addEventListener('click', () => setPreference('accent', button.dataset.accentChoice)));
  compactToggle.addEventListener('change', event => setPreference('compact', event.target.checked));
  motionToggle.addEventListener('change', event => setPreference('motion', event.target.checked));

  document.getElementById('resetSettings').addEventListener('click', () => {
    preferences = { ...defaults };
    savePreferences();
    applyPreferences();
    showToast(translations[preferences.language].settingsResetDone);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && settingsPanel.classList.contains('open')) closeSettings();
    if (event.key === 'Escape' && primaryNav.classList.contains('open')) closeMobileMenu();
    if (event.key === 'Tab' && settingsPanel.classList.contains('open')) {
      const focusable = [...settingsPanel.querySelectorAll('button:not([disabled]),select:not([disabled]),input:not([disabled]),a[href]')].filter(item => !item.hasAttribute('hidden'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
  primaryNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMobileMenu));

  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    filterProjects();
  }));
  projectSearch.addEventListener('input', filterProjects);

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 420);
  }, { passive: true });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: preferences.motion ? 'smooth' : 'auto' }));

  if (window.matchMedia) {
    const colorScheme = window.matchMedia('(prefers-color-scheme: light)');
    const updateSystemTheme = () => { if (preferences.theme === 'system') applyPreferences(); };
    if (typeof colorScheme.addEventListener === 'function') colorScheme.addEventListener('change', updateSystemTheme);
    else if (typeof colorScheme.addListener === 'function') colorScheme.addListener(updateSystemTheme);
  }

  document.getElementById('yearNow').textContent = String(new Date().getFullYear());
  applyPreferences();
  filterProjects();
})();
