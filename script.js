'use strict';

const projects = [
  { title: 'Издательство АСТ', tag: 'Digital · Издательский дизайн', types: ['digital'], cover: 'ast-romance', images: ['ast-romance', 'ast-classics'], labels: ['Карточки романтической серии', 'Карточки классической литературы'], task: 'Привлечь внимание к книгам и наглядно представить особенности изданий.', solution: 'Композиция вокруг обложки, выразительный цвет, типографика и декоративные акценты. Для каждого издания — собственное визуальное настроение.' },
  { title: 'Ariana Grande', tag: 'Print · Буклет', types: ['print'], cover: 'ariana', images: ['ariana', 'ariana-spread', 'ariana-layout'], labels: ['Мокап буклета', 'Разворот буклета', 'Макет и форма с вырубкой'], task: 'Разработать информационный буклет об артистке и подготовить его к печати.', solution: 'Контрастная чёрно-красная концепция, работа с фотографиями и типографикой, нестандартная форма с вырубкой. Макет подготовлен в Adobe InDesign.' },
  { title: 'Гранж', tag: 'Digital · Серия карточек', types: ['digital'], cover: 'grunge', images: ['grunge', 'grunge-cards'], labels: ['Мокап серии', 'Полная серия карточек'], task: 'Передать эстетику гранжа в образовательной серии карточек для Telegram.', solution: 'Девять композиций объединены потёртыми текстурами, рваными формами, рукописной типографикой и красно-чёрной палитрой.' },
  { title: 'Vinyl Sounds', tag: 'Digital · Дизайн сайта', types: ['digital'], cover: 'vinyl', images: ['vinyl', 'vinyl-web', 'vinyl-mobile'], labels: ['Мокап сайта', 'Веб-версия', 'Мобильная версия'], task: 'Разработать дизайн интернет-магазина виниловых пластинок с удобным каталогом.', solution: 'Тёмная музыкальная эстетика, красные акценты, крупная типографика, навигация, категории, фильтры и карточки товаров. Макеты мобильной и веб-версий.' },
  { title: 'Логотипы', tag: 'Branding · Айдентика', types: ['identity'], cover: 'logos', images: ['logos'], labels: ['Подборка логотипов'], task: 'Подборка логотипов из портфолио.', solution: 'Разные визуальные решения для брендов и организаций: от лаконичной геометрии до иллюстративных знаков.' },
  { title: 'Афиши', tag: 'Print · Печатный дизайн', types: ['print'], cover: 'posters', images: ['posters'], labels: ['Подборка афиш'], task: 'Подборка афиш и рекламных материалов.', solution: 'Выразительные композиции, типографика и цветовые решения, адаптированные под тематику событий.' },
  { title: 'Комикс', caseTitle: 'Комикс «Хоже и ишак»', tag: 'Illustration · Print', types: ['illustration', 'print'], cover: 'comic', images: ['comic-cover', 'comic'], labels: ['Обложка и диплом', 'Развороты комикса'], task: 'Адаптировать сюжет кабардинского фольклора в детский комикс.', solution: 'Яркие иллюстрации и последовательное повествование через сцены и реплики. Работа заняла второе место в конкурсе «Сказки в комиксах», 2024.' },
  { title: 'Ателье', tag: 'Branding · Print', types: ['identity', 'print'], cover: 'atelier', images: ['atelier'], labels: ['Навигация, визитка и каталог услуг'], task: 'Создать целостную визуальную коммуникацию ателье.', solution: 'Визитка, навигация и каталог услуг объединены чёрно-белой палитрой, орнаментом и единой типографикой.' }
];

const imageSizes = {
  'ast-romance': [1344, 1242], 'ast-classics': [1404, 1216], ariana: [1450, 816], 'ariana-spread': [1450, 816], 'ariana-layout': [1451, 965],
  grunge: [1450, 816], 'grunge-cards': [1284, 1263], vinyl: [1450, 911], 'vinyl-web': [3840, 2160], 'vinyl-mobile': [984, 1277],
  logos: [1450, 648], posters: [3140, 1380], 'comic-cover': [1360, 940], comic: [2020, 960], atelier: [1451, 1306]
};
const grid=document.querySelector('#project-grid');
const dialog = document.querySelector('#case-dialog');
const content = document.querySelector('#case-content');
const closeButton = document.querySelector('#close-dialog');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const asset = name => `assets/${name}.webp`;
let lastFocus, activeProject, selectedImage = 0, closeTimer;

projects.forEach((project, index) => {
  const article = document.createElement('article');
  article.className = `project project--${['wide', 'offset', 'left', 'right'][index % 4]}`;
  article.dataset.types = project.types.join(' ');
  article.dataset.reveal = '';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'project-open';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-controls', 'case-dialog');
  button.setAttribute('aria-label', `Открыть проект «${project.title}»`);
  const [width, height] = imageSizes[project.cover];
  const coverDescription = `${project.caseTitle || project.title} — ${project.labels[project.images.indexOf(project.cover)]}`;
  button.innerHTML = `<span class="project-image"><img src="${asset(project.cover)}" alt="${escapeHTML(coverDescription)}" width="${width}" height="${height}" loading="lazy" decoding="async"></span><span class="project-caption"><span><span class="project-title">${escapeHTML(project.title)}</span><span class="project-tag">${escapeHTML(project.tag)}</span></span><span class="project-arrow" aria-hidden="true">↗</span></span>`;
  button.addEventListener('click', () => openCase(project, button));
  article.append(button);
  grid.append(article);
});

function showImage(index) {
  selectedImage = (index + activeProject.images.length) % activeProject.images.length;
  const name = activeProject.images[selectedImage];
  const label = activeProject.labels[selectedImage];
  const image = content.querySelector('#case-image');
  const [width, height] = imageSizes[name];
  image.width = width;
  image.height = height;
  image.alt = `${activeProject.caseTitle || activeProject.title} — ${label}`;
  image.src = asset(name);
  content.querySelector('#case-image-caption').textContent = label;
  const originalLink = content.querySelector('.original-link');
  originalLink.href = asset(name);
  originalLink.setAttribute('aria-label', `Открыть оригинал: ${label}, в новой вкладке`);
  content.querySelectorAll('.case-thumbnails button').forEach((button, i) => button.setAttribute('aria-pressed', String(i === selectedImage)));
}

function openCase(project, trigger) {
  if (dialog.open) return;
  clearTimeout(closeTimer);
  dialog.classList.remove('is-closing');
  lastFocus = trigger;
  activeProject = project;
  const title = project.caseTitle || project.title;
  const thumbs = project.images.length > 1 ? `<div class="case-thumbnails" role="group" aria-label="Изображения проекта">${project.images.map((name, i) => `<button type="button" data-image="${i}" aria-label="${escapeHTML(project.labels[i])}" aria-pressed="${i === 0}"><img src="${asset(name)}" alt="" width="90" height="68" loading="lazy"></button>`).join('')}</div>` : '';
  content.innerHTML = `<div class="case-header"><p class="eyebrow">${escapeHTML(project.tag)}</p><h2 id="case-title">${escapeHTML(title)}</h2><div class="case-text"><div><h3>Задача</h3><p>${escapeHTML(project.task)}</p></div><div><h3>Решение</h3><p>${escapeHTML(project.solution)}</p></div></div></div><div class="case-gallery"><figure><div class="case-stage"><img id="case-image" alt="" decoding="async"></div><figcaption class="case-image-caption" id="case-image-caption" aria-live="polite"></figcaption></figure><div class="case-toolbar"><div class="case-gallery-nav" role="group" aria-label="Переключение изображений" ${project.images.length < 2 ? 'hidden' : ''}><button type="button" data-direction="-1" aria-label="Предыдущее изображение">←</button><button type="button" data-direction="1" aria-label="Следующее изображение">→</button></div><a class="original-link" target="_blank" rel="noopener">Полный размер ↗</a></div>${thumbs}</div>`;
  showImage(0);
  content.querySelectorAll('[data-image]').forEach(button => button.addEventListener('click', () => showImage(Number(button.dataset.image))));
  content.querySelectorAll('[data-direction]').forEach(button => button.addEventListener('click', () => showImage(selectedImage + Number(button.dataset.direction))));
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('lock');
  closeButton.focus({ preventScroll: true });
}

function closeCase() {
  if (!dialog.open || dialog.classList.contains('is-closing')) return;
  if (motionPreference.matches) { dialog.close(); return; }
  dialog.classList.add('is-closing');
  closeTimer = setTimeout(() => dialog.close(), 160);
}

document.querySelectorAll('.filters button').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(filter => {
      filter.classList.toggle('active', filter === button);
      filter.setAttribute('aria-pressed', String(filter === button));
    });
    const filter = button.dataset.filter;
    grid.classList.toggle('is-filtered', filter !== 'all');
    grid.querySelectorAll('.project').forEach(article => {
      article.hidden = filter !== 'all' && !article.dataset.types.split(' ').includes(filter);
      article.classList.remove('reveal-pending');
    });
    document.querySelector('#filter-status').textContent = filter === 'all' ? 'Показаны все проекты.' : `Показаны проекты направления ${button.textContent}.`;
  });
});

closeButton.addEventListener('click', closeCase);
dialog.addEventListener('cancel', event => { event.preventDefault(); closeCase(); });
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) closeCase();
});
dialog.addEventListener('close', () => {
  clearTimeout(closeTimer);
  dialog.classList.remove('is-closing');
  document.body.classList.remove('lock');
  lastFocus?.focus({ preventScroll: true });
});
dialog.addEventListener('keydown', event => {
  if ((event.key === 'ArrowLeft' || event.key === 'ArrowRight') && activeProject.images.length > 1) {
    event.preventDefault();
    showImage(selectedImage + (event.key === 'ArrowRight' ? 1 : -1));
  }
  if (event.key !== 'Tab') return;
  const elements = [...dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')].filter(element => !element.disabled && element.getClientRects().length > 0);
  const first = elements[0], last = elements[elements.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
});

if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.remove('reveal-pending'); observer.unobserve(entry.target); }
    });
  }, { threshold: .08 });
  document.querySelectorAll('[data-reveal]').forEach(element => {
    if (element.getBoundingClientRect().top > window.innerHeight) { element.classList.add('reveal-pending'); observer.observe(element); }
  });
}
