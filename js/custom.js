/*!
 * Vanilla JS code for Admin-123 pages.
*/

// SSR Agent test
function isAgent() {
  if (typeof navigator === 'undefined') return false; 
  const ua = navigator.userAgent;
  const botPattern = /bot|spider|crawl|crawler|slurp|screenshot|lighthouse|chrome-lighthouse|google|yandex|bing|baidu|yahoo|duckduckgo|vkshare|facebookexternalhit|twitterbot|linkedinbot|embedly|quora/i;
  const isAutomation = /headless|puppeteer|selenium|playwright|webdriver/i.test(ua) || navigator.webdriver;
  return botPattern.test(ua) || isAutomation;
}

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  if (isAgent()) {
    // document.getElementsByTagName("BODY")[0].style.display = "none";
    document.body.textContent = "403 Forbidden";
    if ( !path.includes('index') && path !== '/' && !path.includes('login') ) {
      window.location.replace('login.html');
    }
  }
});
// End: SSR

// Enable Bootstrap popovers
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]')
const popoverList = [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl))

// Enable Bootstrap tooltips
var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
  return new bootstrap.Tooltip(tooltipTriggerEl)
})
// End: Bootstrap utils

// Back to top button
let backToTopBtn = document.getElementById("btn-back-to-top");
// On scroll event
window.onscroll = function () {
  scrollFunction();
};
// When the user scrolls down 20px from the top of the document, show the button
function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
}
// When the user clicks on the button, scroll to the top of the document
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", backToTop);
  function backToTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }
}
// End:Back to top button

// Toggle large font
const largeFontBtn = document.getElementById('toggleLargeFontBtn');
if (largeFontBtn) {
  largeFontBtn.addEventListener('click', () => {
    document.body.classList.toggle('font-large');
  });
}
// End: Toggle Large font

// Simple keywords highlight at page search
const searchBar = document.getElementById('searchBar'); 
const searchBtn = document.getElementById('searchBtn'); 
const searchClearBtn = document.getElementById('searchClearBtn'); 
var markContext, markInstance;

// Search on pressed 'Enter' key
if (searchBar) {
  searchBar.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
      event.preventDefault(); 
      const searchValue = event.target.value;
      if (searchValue.trim() === '') {
        searchBar.focus();
        return;
      }
      find(searchValue)
      markContext = document.querySelector(".app-wrapper");
      markInstance = new Mark(markContext);
      markInstance.unmark();
      markInstance.mark(searchBar.value);
    }
  });
}

// Unmark search on ESC
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    markContext = document.querySelector(".app-wrapper");
    markInstance = new Mark(markContext);
    markInstance.unmark();
  }
});

// If search input is empty - unmark context
if (searchBar) {
  searchBar.addEventListener('input', function(event) {
    const searchValue = event.target.value; 
    if (searchValue.trim() === '') {
      markContext = document.querySelector(".app-wrapper");
      markInstance = new Mark(markContext);
      markInstance.unmark();
    }
  });
}

// Search on press search button 
if (searchBar) {
  searchBtn.addEventListener("click", ()=>{
    if (searchBar.value.trim() === '') {
      searchBar.focus();
      return;
    }
    find(searchBar.value)
    markContext = document.querySelector(".app-wrapper");
    markInstance = new Mark(markContext);
    markInstance.unmark();
    markInstance.mark(searchBar.value); 
  });
}
// End: Page search

// Footer
const footerTextContent = document.querySelector('#footer-text-content');
if (footerTextContent) {
  footerTextContent.innerHTML = `<small><u>Не является</u> официальным ресурсом РУП "Белтелеком" &nbsp;2027 &#128383;<small>`
}
// End: Footer

// Nav footer
const navfooterTextContent = document.querySelector('#nav-footer');
if (navfooterTextContent) {
  navfooterTextContent.innerHTML = `
  <i class="bi bi-globe2"></i>
  <a href="#" class="text-muted">ins1x.github.io</a>
  `
  // <a href="https://123-admin.short.do" class="text-muted">123-admin.short.do</a>
  // <a href="https://ins1x.github.io/123/pages/login.html" class="text-muted">ins1x.github.io</a>
}
// End: Footer

// Disclaimer
const devDisclaimer = document.querySelector('#devDisclaimer');
if (devDisclaimer) {
  devDisclaimer.innerHTML = `
  Возможны опечатки и неточности. Если обнаружили ошибку сообщите пожалуйста об этом разработчику. 
  Портал Admin-123 <u>не является</u> разработкой либо официальным ресурсом РУП "Белтелеком"
  `;
}
// End: Disclaimer

// Master templates
const now = new Date();
let date_year = now.getFullYear();
let date_month = now.getMonth() + 1;
let date_day = now.getDate() + 1;
// Format manually as YYYY-MM-DD
const tommorow = `${date_year}-${String(date_month).padStart(2, '0')}-${String(date_day).padStart(2, '0')}`;
if (date_day < 28) {
  date_day = now.getDate() + 4;
} 
const inaweek = `${date_year}-${String(date_month).padStart(2, '0')}-${String(date_day).padStart(2, '0')}`;

const templatesDataTable = [
  { name: 'Замена модема с проверкой', template: 'Необходим выезд для проверки качества предоставления. Протестировать работу услуги с проверочного устройства. Взять модем под под блок Huawei/ZTE для теста и возможной замены.' },
  { name: 'Замена модема', template: 'Необходима замена модема + блок питания под блок Huawei/ZTE. Владелец+'},
  { name: 'Замена модема двух.диап', template: 'Нарекания на качество предоставления. Необходима замена модема на двух-диапазонный. Тариф соответсвует. Владелец+'},
  { name: 'Замена STB', template: `Необходим выезд на ${tommorow} для проверки работы услуги ZALA. Взять STB приставку для теста и возможной замены. Владелец+`},
  { name: 'Перенос первоначального', template: `По согласованию с аб-том перенос первоначального выезда спец-та на ${inaweek}. Возьмите в работу`},
  { name: 'Наряд первоначальный', template: `По согласованию с аб-том назначен первоначальный выезд спец-та на ${inaweek} Необходимо подготовить наряд. Возьмите в работу`},
  { name: 'Наряд первоначальный + оборуд', template: `По согласованию с аб-том назначен выезд первоначального на ${inaweek} Необходимо подготовить оборудование под аб-та и документы. Возьмите в работу.` },
  { name: 'Наряд первоначальный нет приложения ZALA', template: 'У абонента ТВ не поддерживает приложение Zala, требуется выдача СТБ для работы телевидения. Необходимо подготовить комплект СТБ + документы для мастера, информацию по оборудованию указать мастеру в заявке, возьмите пожалуйста в работу.' },
  { name: 'Первоначальный доп. STB', template: 'Необходимо установить и настроить дополнительную приставку. Оборудование не получали. Взять сетевой до 10м. Владелец+' },
  { name: 'Первоначальный PON есть ОРА', template: 'Новый. LOS. ОРА - есть, в помещении физику подкл. осматривали, визуально без повреждений. Оборудование на руках.' },
  { name: 'Первоначальный PON нет ОРА', template: 'Новый. LOS. ОРА - нет, в помещении физику подкл. осматривали, визуально без повреждений. Оборудование на руках.' },
  { name: 'ЛКЦ проверка коммутации', template: 'Новый. LOS. Необходим выезд для проверки коммутации. В помещении физику подкл. осматривали, визуально без повреждений.' },
  { name: 'ЦРУС нет лимита', template: `Необходим выезд первоначального на ${inaweek} лимитов нет. Уточните возможность назначить сверх лимита.` },
  { name: 'Переобжатие', template: 'Необходим выезд для проверки работы услуги. Взять обжимник, коннекторы, проверить сетевой провод.' },
  { name: '1305/1901', template: 'Взять обжимник СК, коннекторы, проверить сетевой провод, взять комплект СТБ для возможной замены, адрес верный, об возможной оплате уведомлен' },
  { name: 'LOS', template: 'LOS. Визуально кабель осматривали, переподключали. Блок норма, адрес верный, об возможной оплате уведомлен' },
  { name: 'Smart Zala (wi-fi)', template: 'Зависания Smart Zala через приложения по Wi-Fi, мастер по проверке качества предоставляемой услуги, проверить настр-ки модема, дать консул-ю по улучшению сигнала вф, взять тестовый сетевой кабель 10 метров для проверки, адрес верный, об возможной оплате уведомлен' },
  { name: 'Подвисания через приложение (wi-fi)', template: 'Выезд для проверки качества предоставляемой услуги. Нарекания на работу Zala через приложение по Wi-Fi. проверить настр-ки модема, дать консул-ю по улучшению сигнала вф, взять тестовый сетевой кабель 10 метров для проверки, адрес верный, об возможной оплате уведомлен' },
  { name: 'Настройки для ZALA yasna ', template: 'Необходимо сбросить кэш приложения. Проверить настройки сети, настроить DNS (МГТС: 194.158.196.245). Попробовать переустановить приложение.' },
  { name: 'Настройки для SMARTZALA ', template: 'Необходимо сбросить кэш приложения. Проверить настройки сети, настроить DNS платформы 82.209.237.230, при проблемах с DNS платформы прописать DNS МГТС: 194.158.196.245. Попробовать переустановить приложение.' },
  { name: '100 МБит-с', template: 'Не поднимается линк выше 100 Мбит-с, кабель 8-ми жильный. Вопрос с падением скорости локального соединения между ПК и модемом. Необходимо проверить сетевой, переобжать. ' },
  { name: 'Because of ring', template: 'Модем уходит из сети по закольцовке. Возможная причина некорректное подключение сетевых проводов, или повреждения изоляции этих проводов (короткое между жилами). Проверить по месту, взять обжимник.' },
  { name: 'Установка Smart ZALA', template: 'Выезд для установки приложения ZALA на ТВ. Взять флешку с apk файлами, установить и проверить работу телевидения' },
  { name: 'Wi-fi + контроллер', template: 'Выезд для проверки качества предоставляемой услуги. Проверить настр-ки оборуд-я, дать консул-ю по улучшению качества работы. по ТП абонента возможно выдача контроллера УД' },
  { name: 'Низкая скорость на ПК по СК', template: 'Низкая скорость на ПК по СК, параметры в норме. Необходимо протестировать работу услуги по кабелю напрямую с модема, продемонстрировать работу услуги абоненту на месте.' },
  { name: 'Нарекания на Wi-fi', template: 'Нарекания на работу по вай-фай. Выезд для проверки качества предоставляемой услуги, проверить настр-ки оборуд-я, дать консультацию по улучшению сигнала вай-фай.' },
  { name: 'Нарекания на Wi-fi на двух-диап', template: 'Нарекания на работу по вай-фай. Выезд для проверки качества предоставляемой услуги, проверить настр-ки оборуд-я, дать консультацию по улучшению сигнала вай-фай. Стоит контроллер двух-диапазонный модем, возможно нужно разнести устройства по разным сетям на 2.4 и 5G, чувствительные устр-ва к стабильному потоку (телевизоры и приставки) рассмотреть возможность подкл по кабелю.' }
];
// End: Master templates

// News block
const newsTable = [
  { date: '2/01/2027', desc: 'Добавлены основные настройки для двух-диапазонных терминалов', link: 'equipment.html'},
  { date: '27/12/2026', desc: 'Обновлены разделы FAQ и Оборудование', link: 'quicksetup.html'},
  { date: '29/11/2026', desc: 'Добавлены CLI команды для DLSAM', link: 'olt.html'},
  { date: '22/11/2026', desc: 'Обновлен алгоритм поиска в шаблонах МБТК', link: 'mbtk.html'},
  { date: '21/11/2026', desc: 'Обновлен раздел онлайн-утилиты, добавлен FAQ', link: 'tools.html'},
  { date: '14/11/2026', desc: 'Полностью переработан раздел онлайн-утилиты', link: 'tools.html'},
  { date: '06/11/2026', desc: 'Обновлено оглавление и раздел основное в MBTK', link: 'mbtk.html'},
  { date: '24/10/2026', desc: 'Добавлены фотографии приставок ZALA в список оборудования', link: 'equipment.html'},
  { date: '21/10/2026', desc: 'Добавлены фотографии ONU/ONT терминалов в список оборудования', link: 'equipment.html'},
  { date: '17/10/2026', desc: 'Обновлен список подразделений для перенаправления в разделе MBTK', link: 'mbtk.html'},
  { date: '14/10/2026', desc: 'Обновлен раздел FAQ', link: 'quicksetup.html'},
  { date: '10/10/2026', desc: 'Обновлен раздел рабочих порталов', link: 'portals.html'},
  { date: '10/09/2026', desc: 'Удалена страница диагностика сети из FAQ', link: 'quicksetup.html'},
  { date: '7/09/2026', desc: 'Добавлен поиск по регионам в шаблонах для МБТК', link: 'mbtk.html'},
  { date: '3/09/2026', desc: 'Добавлено оглавление в шаблонах MBTK и изменена шапка портала', link: 'mbtk.html'},
  { date: '30/08/2026', desc: 'Добавлены шаблоны Мой Белтелком (веб-версия)', link: 'mbtk.html'},
  { date: '21/08/2026', desc: 'Обновлен раздел быстрой настройки (FAQ) и основное меню', link: 'quicksetup.htm'},
  { date: '10/08/2026', desc: 'Обновлена информация по DSL модемам и приставкам ZALA', link: 'equipment.html#dsl'},
  { date: '2/08/2026', desc: 'Обновлена информация по Двух-диапазонным терминалам', link: 'equipment.html#dual-band'},
  { date: '29/07/2026', desc: 'Список рабочих порталов теперь расположен на отдельной вкладке', link: 'portals.html'}
];

const whatsnew = document.querySelector('#whatsnew');
if (whatsnew) {
  const rowsNewsTable = newsTable.map(data => {
    return `
      <a href="${data.link}" class="list-group-item list-group-item-action">
        ${data.desc}<br>
        <small class="text-secondary icon-link icon-link-hover"><i class="bi bi-arrow-return-right"></i> Перейти &nbsp; ${data.date}</small>
      </a>
    `;
  }).join('');
  whatsnew.innerHTML = rowsNewsTable;
}

// End: News block

// Generate navigation menu
const navigationMenuTable = [
  { desc: 'Главная', icon: 'bi-grid-1x2', link: 'dashboard.html'},
  { desc: 'Оборудование', icon: 'bi-router', link: 'equipment.html'},
  { desc: 'Рабочие порталы', icon: 'bi-grid-3x3-gap-fill', link: 'portals.html'},
  { desc: 'Онлайн утилиты', icon: 'bi-gear-wide-connected', link: 'tools.html'},
  { desc: 'FAQ', icon: 'bi-patch-question', link: 'quicksetup.html'},
  { desc: 'Шаблоны МБТК', icon: 'bi-person-badge', link: 'mbtk.html'},
  { desc: 'OLT команды', icon: 'bi-terminal', link: 'olt.html'}
];

const currentPath = window.location.pathname; 
const currentPageName = currentPath.split('/').filter(Boolean).pop(); 
const navigationMenu = document.querySelector('#navigation');
if (navigationMenu) {
  const rowsNavigationTable = navigationMenuTable.map(data => {
    if (data.link.toLowerCase().includes(currentPageName.toLowerCase())) {
      return `<li class="nav-item"><a href="${data.link}" class="nav-link active"><i class="nav-icon bi ${data.icon}" aria-hidden="true"></i><p>${data.desc}</p></a></li>`;
    } else {
      return `<li class="nav-item"><a href="${data.link}" class="nav-link"><i class="nav-icon bi ${data.icon}" aria-hidden="true"></i><p>${data.desc}</p></a></li>`;
    }
  }).join('');
  // navigationMenu.innerHTML = rowsNavigationTable.concat('<li class="nav-header"><a href="https://github.com/ins1x/OLT/wiki/HUAWEI" class="btn btn-sm btn-outline-light w-100 d-flex align-items-center justify-content-center gap-2"><i class="bi bi-github" aria-hidden="true"></i>Git OLT</a></li>');
  navigationMenu.innerHTML = rowsNavigationTable;
  
  // Generate breadcrumb dropdown
  const breadcrumbDropdown = document.querySelector('#breadcrumb-dropdown');
  if (breadcrumbDropdown) {
    const rowsBreadcrumbTable = navigationMenuTable.map(data => {
      return `
         <li><a class="dropdown-item" href="${data.link}" aria-current="true"><i class="nav-icon bi ${data.icon}" aria-hidden="true"></i> ${data.desc}</a></li>
      `;
    }).join('');
    breadcrumbDropdown.innerHTML = rowsBreadcrumbTable;
  }
  // End: breadcrumb
}
// End: Navigation menu