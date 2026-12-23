/* Three persistent scroll regions. Existing editorial sections are reused below. */
(() => {
  const originalMain = document.querySelector('main');
  const originalCover = document.querySelector('#cover');
  const originalContents = document.querySelector('#contents');
  const originalSections = [...document.querySelectorAll('.chapter')];
  const originalFooter = document.querySelector('footer');
  const labels = { soulart: 'SoulArt', amiverse: 'Amiverse', sezer: 'RE:FORM' };
  const order = ['soulart', 'amiverse', 'sezer'];
  const sourcePage = (index, caption) => Reform.visualExample(caption);
  const blank = (heading, text = 'Авторские материалы будут добавлены позже. Правила пока не утверждены.') => pending(heading, text);
  const makeChapter = (title, copy, html, className = '') => {
    const node = document.createElement('section');
    node.className = `chapter ${className}`;
    node.innerHTML = `<div class="chapter-meta"><span></span><span>IDENTITY SYSTEM / V.0.2</span></div><div class="chapter-heading"><span></span><h2>${title}</h2></div><p class="chapter-copy">${copy}</p>${html}`;
    return node;
  };
  const centerChapters = [0, 1, 2, 3, 4, 8].map(i => originalSections[i]);
  centerChapters[4].querySelector('h2').textContent = 'Amiverse Identity';
  centerChapters[4].querySelector('.chapter-copy').textContent = 'Логотип с названием и самостоятельный знак Amiverse — из предоставленного авторского SVG. Фирменные правила будут добавлены по мере разработки.';
  centerChapters[4].querySelector('#logo-display img').alt = 'Amiverse — оригинальный логотип с названием и знаком';
  centerChapters[4].insertAdjacentHTML('beforeend', `<div class="amiverse-sign"><h3>Самостоятельный знак</h3><div class="display dark" id="amiverse-symbol-display"><img src="assets/amiverse-symbol.svg" alt="Amiverse — оригинальный знак" width="976" height="954"><span class="display-note">ORIGINAL SYMBOL / SVG</span></div><div class="controls"><span>ФОН</span><button data-bg="dark" data-display="amiverse-symbol-display" aria-pressed="true">Тёмный</button><button data-bg="light" data-display="amiverse-symbol-display" aria-pressed="false">Светлый</button><button data-bg="gray" data-display="amiverse-symbol-display" aria-pressed="false">Серый</button><a href="assets/amiverse-symbol.svg" download>Скачать знак SVG </a></div><p>Оба варианта выделены из авторского файла без перерисовки контуров.</p></div>`);
  centerChapters[5].querySelector('.chapter-copy').textContent = 'Оригинальный логотип Amiverse и доступ к материалам направлений.';
  centerChapters[5].querySelectorAll('.asset-row')[1].remove();
  centerChapters[5].insertAdjacentHTML('beforeend', '<div class="asset-row"><span>Amiverse / Самостоятельный знак<br>SVG / оригинальные контуры</span><a href="assets/amiverse-symbol.svg" download>Скачать SVG </a></div><div class="asset-row"><span>Amiverse / Авторский исходник<br>Оба варианта на одном листе</span><a href="assets/amiverse-lockup.svg" download>Скачать исходный SVG </a></div>');
  centerChapters[5].insertAdjacentHTML('beforeend', `<div class="asset-row"><span>02 / RE:FORM<br>Авторский брендбук и палитра</span><a href="#/sezer/assets">Открыть материалы RE:FORM </a></div><div class="asset-row"><span>03 / SoulArt<br>Оригинальный логотип / SVG и AI</span><a href="#/soulart/assets">Открыть библиотеку SoulArt </a></div>`);
  const language = centerChapters[3].querySelector('.language-list');
  const articles = [...language.children];
  language.replaceChildren(articles[0], articles[2], articles[1]);
  language.children[1].querySelector('span').textContent = '02 / SOULART';
  language.children[2].querySelector('span').textContent = '03 / SEZER + RE:FORM';
  language.children[0].insertAdjacentHTML('beforeend', '<p class="example-pending">Авторские 3D-примеры и персонажи будут добавлены позже.</p>');
  language.children[1].insertAdjacentHTML('beforeend', '<figure class="rf-figure soul-language-example"><img src="assets/soulart/soulart-logo.svg" alt="Hand Drawn — оригинальный леттеринг и персонаж SoulArt" width="1922" height="604"><figcaption>Леттеринг и авторский персонаж / из логотипа SoulArt</figcaption></figure>');
  language.children[2].insertAdjacentHTML('beforeend', sourcePage(9, 'Цифровая графика и дизеринг RE:FORM'));
  centerChapters[3].querySelector('.status').textContent = 'Стили — части общего визуального языка, а не самостоятельные бренды.';
  centerChapters[2].querySelector('.tree-branches>div:first-child').insertAdjacentHTML('beforeend', '<a class="direction-link" href="#/soulart">Открыть SoulArt </a>');
  centerChapters[2].querySelector('.tree-branches>div:last-child').insertAdjacentHTML('beforeend', '<a class="direction-link" href="#/sezer">Открыть Sezer </a>');

  const soulChapters = [
    makeChapter('Philosophy', 'SoulArt — творческая личность Amiverse: графический дизайн, фотография и искусство.', blank('Авторское высказывание', 'Место для философии, ценностей и авторского манифеста SoulArt.')),
    makeChapter('Logos', 'Оригинальный логотип SoulArt: авторский персонаж, леттеринг и оранжевый мазок. Контуры и цвета сохранены из AI-файла.', `<div class="soul-logo-preview" data-soul-background="cream"><img src="assets/soulart/soulart-logo.svg" alt="Оригинальный логотип SoulArt" width="1922" height="600"></div><div class="controls"><span>ФОН</span><button type="button" data-soul-bg="cream" aria-pressed="true">Фирменная поверхность</button><button type="button" data-soul-bg="white" aria-pressed="false">Белый</button><a href="assets/soulart/soulart-logo.svg" download>Скачать SVG </a></div><p class="status">Построение, охранное поле и минимальный размер пока не утверждены.</p>`),
    makeChapter('Color Palette', 'Место для утверждённой палитры и цветовых сочетаний.', blank('Палитра в разработке', 'Кремовая подача этого пространства — оформление документа, а не утверждённое правило SoulArt.')),
    makeChapter('Typography', 'Шрифты, леттеринг и типографические композиции.', blank('Типографическая система')),
    makeChapter('Graphic Elements', 'Иллюстрации, мазки и авторская графика. Hand Drawn — рисованная составляющая общего визуального языка.', blank('Авторская графика')),
    makeChapter('Applications', 'Примеры применения айдентики в реальных работах.', blank('Галерея применений')),
    makeChapter('Assets', 'Библиотека оригинальных материалов SoulArt.', '<div class="asset-row"><span>SoulArt / Оригинальный логотип<br>SVG / векторные контуры из AI</span><a href="assets/soulart/soulart-logo.svg" download>Скачать SVG </a></div><div class="asset-row"><span>SoulArt / Авторский исходник<br>Adobe Illustrator</span><a href="assets/soulart-logo.ai" download>Скачать AI </a></div>')
  ];
  const sezerChapters = [
    makeChapter('Sezer', 'Технологии, разработка и цифровые интерфейсы. Одна из двух авторских личностей Amiverse и основатель RE:FORM.', Reform.founder()),
    makeChapter('Philosophy', 'Технологии как инструмент развития и переосмысления формы.', Reform.philosophy()),
    makeChapter('Pixel Aesthetics', 'Pixel Art — цифровая эстетика Sezer и RE:FORM: пиксельная графика, дизеринг и цифровая типографика.', Reform.pixel()),
    makeChapter('RE:FORM', 'Технологический бренд направления Sezer. Авторская визуальная система, версия 1.0.', Reform.about(), 'reform'),
    makeChapter('Logo System', 'Концепция, построение и правила использования — из авторского брендбука.', Reform.logos(), 'reform'),
    makeChapter('Color System', 'Основная, дополнительная и акцентная палитры RE:FORM.', Reform.palette(), 'reform'),
    makeChapter('Typography', 'Типографическая система RE:FORM: Orbitron, Inter и JetBrains Mono.', Reform.typography(), 'reform'),
    makeChapter('Graphic System', 'Модульная сетка, паттерны и визуальный язык.', Reform.graphics(), 'reform'),
    makeChapter('Applications', 'Реальные примеры применения айдентики из авторского файла.', Reform.applications(), 'reform'),
    makeChapter('Assets', 'Отдельные векторные элементы и оригинальный брендбук RE:FORM.', Reform.assets(), 'reform')
  ];
  const books = {
    soulart: { title: 'SoulArt', titleLines: 'Творчество.<br>Авторский почерк.', copy: 'Творческое направление Amiverse. Авторский логотип и структура будущего брендбука.', slugs: ['philosophy', 'logos', 'palette', 'typography', 'graphics', 'applications', 'assets'], chapters: soulChapters },
    amiverse: { title: 'Amiverse', titleLines: 'Одна вселенная.<br>Множество<br><em>проявлений.</em>', copy: 'Краткий экскурс по авторской вселенной и её визуальному языку.', slugs: ['introduction', 'philosophy', 'architecture', 'language', 'identity', 'assets'], chapters: centerChapters },
    sezer: { title: 'RE:FORM', titleLines: 'Технологии.<br>Новая форма.', copy: 'Цифровая личность Sezer и авторский брендбук RE:FORM.', slugs: ['introduction', 'philosophy', 'pixel', 'reform', 'logos', 'palette', 'typography', 'graphics', 'applications', 'assets'], chapters: sezerChapters }
  };
  if (window.ExpandedBooks) ExpandedBooks.install(books);
  if (window.InteractiveIdentity) InteractiveIdentity.install(books);
  if (window.BrandExperience) BrandExperience.install(books);
  if (window.AuthorLayouts) AuthorLayouts.install(books);
  SoulArtBook.install(books);
  let positions = {};
  try { positions = JSON.parse(sessionStorage.getItem('amv-book-positions') || '{}'); } catch { /* Storage is optional. */ }
  const main = document.createElement('main');
  main.className = 'spaces-stage';
  main.id = 'spaces-stage';
  const track = document.createElement('div');
  track.className = 'spaces-track';
  main.append(track);
  for (const key of order) {
    const book = books[key];
    const panel = document.createElement('div');
    panel.className = `space space-${key}`;
    panel.id = `space-${key}`;
    panel.dataset.space = key;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', `${labels[key]} — брендбук`);
    panel.tabIndex = -1;
    book.panel = panel;
    let cover;
    if (key === 'amiverse') {
      cover = originalCover;
      cover.id = 'amiverse-cover';
      cover.querySelector('.cover-foot span:nth-child(2)').textContent = '00—05';
      cover.querySelector('.enter').href = '#/amiverse/contents';
      cover.querySelector('.cover-meta span:last-child').textContent = 'DOCUMENT 001 — V.0.2';
      if (book.expanded) {
        cover.querySelector('.cover-meta span:first-child').textContent = 'AMIVERSE / СИСТЕМА ИДЕНТИЧНОСТИ';
        cover.querySelector('.cover-meta span:last-child').textContent = 'ДОКУМЕНТ 001 / ПРОЕКТ 1.0';
        cover.querySelector('h1').innerHTML = 'Одна вселенная.<br><em>Множество форм.</em>';
        cover.querySelector('.cover-bottom>p').innerHTML = 'Творчество. Технологии.<br>Пространство без фиксированной формы.';
        cover.querySelector('.wordmark-note').textContent = 'Оригинальный леттеринг и знак';
        cover.querySelector('.cover-foot span:first-child').textContent = 'БРЕНДБУК / 1920 × 1080 / ПРОЕКТ ДЛЯ УТВЕРЖДЕНИЯ';
        cover.querySelector('.cover-foot span:nth-child(2)').textContent = '01—35';
        cover.querySelector('.cover-foot span:last-child').textContent = 'Прокрутите к содержанию ↓';
      }
    } else {
      cover = document.createElement('section');
      cover.className = 'direction-cover';
      cover.id = `${key}-cover`;
      cover.innerHTML = `<div class="section-label"><span>${key === 'soulart' ? 'LEFT / 01' : 'RIGHT / 03'}</span><span>AMIVERSE / ${key === 'soulart' ? 'CREATIVE' : 'TECHNOLOGY'}</span></div><div class="direction-title"><span class="technical">${key === 'soulart' ? 'СТРУКТУРА В РАЗВИТИИ' : 'ЛИЧНОСТЬ И ТЕХНОЛОГИЧЕСКИЙ БРЕНД'}</span><h1>${book.title}</h1><p>${book.copy}</p></div><div class="direction-foot"><span class="technical">${key === 'soulart' ? 'АВТОРСКИЕ МАТЕРИАЛЫ ОЖИДАЮТСЯ' : 'RE:FORM — АВТОРСКИЙ БРЕНДБУК 1.0'}</span><a class="enter" href="#/${key}/contents"><span>Открыть содержание</span><span></span></a></div>`;
    }
    if (key === 'sezer') {
      cover.querySelector('h1').innerHTML = Reform.image('reform-logo.svg', 'RE:FORM — оригинальный логотип', 'reform-hero-logo', true);
      cover.querySelector('.direction-title>.technical').textContent = 'SEZER / FOUNDER & CREATIVE DIRECTOR';
      cover.querySelector('.direction-title>p').innerHTML = '<span class="rf-cover-descriptor">TECHNOLOGY <b>×</b> DESIGN <b>×</b> LIFE</span><br>Руководство по визуальной идентичности бренда';
      cover.querySelector('.direction-title h1').append(cover.querySelector('.rf-cover-descriptor'));
      cover.querySelector('.direction-title>p br').remove();
    }
    if (key === 'soulart') {
      cover.querySelector('h1').innerHTML = '<img class="soulart-hero-logo" src="assets/soulart/soulart-logo.svg" alt="SoulArt — оригинальный логотип" width="1922" height="600">';
      cover.querySelector('.direction-title>.technical').textContent = 'SOULART / АВТОРСКИЙ ЛОГОТИП';
      cover.querySelector('.direction-foot>.technical').textContent = 'ОРИГИНАЛЬНЫЕ КОНТУРЫ / ФИРМЕННЫЕ ЦВЕТА';
      if (book.expanded) cover.querySelector('.direction-title>p').innerHTML = 'Творчество как способ быть собой.<br>Картавый Амиго / SoulArt';
    }
    const contents = originalContents.cloneNode(true);
    contents.id = `${key}-contents`;
    contents.querySelector('.section-label span:last-child').textContent = `${book.title.toUpperCase()} / СОДЕРЖАНИЕ`;
    contents.querySelector('h2').innerHTML = book.titleLines;
    contents.querySelector('.contents-intro>p').textContent = book.copy;
    contents.querySelector('.edition strong').textContent = '0.2';
    contents.querySelector('.edition>span:last-child').textContent = key === 'soulart' ? 'Оригинальный логотип доступен в SVG и AI. Остальные разделы подготовлены для наполнения.' : key === 'amiverse' ? 'Обзор вселенной. Полные документы направлений находятся слева и справа.' : 'Обзор Sezer и визуальная система RE:FORM из отдельных авторских объектов.';
    if (book.expanded) {
      contents.querySelector('.edition strong').textContent='1.0';
      contents.querySelector('.edition>span:last-child').textContent=key==='amiverse'?'35 разворотов. Авторские логотипы и проект изменяемой айдентики.':'Обложка и 22 раздела. Авторский логотип и полное текстовое наполнение.';
    }
    const toc = contents.querySelector('nav');
    toc.removeAttribute('id');
    toc.setAttribute('aria-label', `Содержание ${book.title}`);
    const pageNumber = i => book.sourceStart ? num(i+book.sourceStart) : book.interactive ? num(i+1) : book.expanded ? num(i+2) : num(i);
    toc.innerHTML = (book.expanded&&!book.interactive?`<a class="toc-link" href="#/${key}/cover"><span>01</span><span>Обложка</span><span></span></a>`:'')+book.chapters.map((chapter, i) => `<a class="toc-link" href="#/${key}/${book.slugs[i]}"><span>${pageNumber(i)}</span><span>${chapter.querySelector('h2').textContent}</span><span></span></a>`).join('');
    const doc = document.createElement('div');
    doc.className = 'document';
    doc.innerHTML = `<aside class="rail"><a href="#/${key}/contents">Содержание </a><div class="rail-track" role="progressbar" aria-label="Прогресс чтения ${book.title}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><nav aria-label="Главы ${book.title}">${book.chapters.map((chapter, i) => `<a href="#/${key}/${book.slugs[i]}" title="${chapter.querySelector('h2').textContent}" aria-label="${pageNumber(i)} ${chapter.querySelector('h2').textContent}">${pageNumber(i)}</a>`).join('')}</nav><span class="reading-percentage">0%</span></aside><div class="book-chapters"></div>`;
    book.chapters.forEach((chapter, i) => {
      chapter.id = `${key}-${book.slugs[i]}`;
      if (!book.expanded) {
        chapter.querySelector('.chapter-heading>span').textContent = num(i);
        chapter.querySelector('.chapter-meta>span:first-child').textContent = `${key === 'sezer' && i >= 3 ? 'RE:FORM' : book.title.toUpperCase()} / ${num(i)}`;
        chapter.querySelector('.chapter-meta>span:last-child').textContent = key === 'sezer' && i >= 3 ? 'АВТОРСКИЙ БРЕНДБУК / V.1.0' : 'IDENTITY SYSTEM / V.0.2';
      }
      doc.querySelector('.book-chapters').append(chapter);
    });
    const footer = originalFooter.cloneNode(true);
    footer.querySelector('span').innerHTML = `${book.title}<br>${book.expanded?'Брендбук / Проект 1.0':'Система идентичности / Версия 0.2'}`;
    footer.querySelector('a').href = `#/${key}/cover`;
    panel.append(cover, contents, doc);
    if (key !== 'sezer') panel.append(footer);
    track.append(panel);
  }
  originalMain.replaceWith(main);
  if (window.ExpandedBooks) ExpandedBooks.activate();
  if (window.InteractiveIdentity) InteractiveIdentity.activate();
  if (window.BrandExperience) BrandExperience.activate();
  if (window.AuthorLayouts) AuthorLayouts.activate();
  SoulArtBook.activate();
  const switcher = document.createElement('nav');
  switcher.className = 'space-switcher';
  switcher.setAttribute('aria-label', 'Направления Amiverse');
  switcher.innerHTML = order.map(key => `<a href="#/${key}" data-space-link="${key}" aria-controls="space-${key}">${labels[key]}</a>`).join('');
  document.querySelector('.topbar>span').replaceWith(switcher);
  document.querySelector('.topbar>a').href = '#/amiverse/cover';
  const controls = document.createElement('nav');
  controls.className = 'space-controls';
  controls.setAttribute('aria-label', 'Горизонтальная навигация');
  controls.innerHTML = '<button class="space-prev" type="button"></button><span class="space-location"><span class="swipe-prompt"><span aria-hidden="true">↔</span> Листайте в стороны</span><span class="space-map" aria-hidden="true"><i></i><i></i><i></i></span><span id="space-indicator"></span></span><button class="space-next" type="button"></button>';
  document.body.append(controls);
  const announcer = document.createElement('div');
  announcer.className = 'sr-only';
  announcer.setAttribute('role', 'status');
  document.body.append(announcer);
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.textContent = 'Перейти к содержимому';
  skip.href = '#/amiverse/contents';
  document.body.prepend(skip);
  let current = 'amiverse';
  let transitionTimer;
  let saveTimer;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  function showToast(message) {
    const el = document.querySelector('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => el.classList.remove('show'), 2200);
  }
  function updateProgress(key) {
    const { panel, chapters } = books[key];
    const max = panel.scrollHeight - panel.clientHeight;
    const percent = max > 0 ? Math.min(100, Math.round(panel.scrollTop / max * 100)) : 0;
    panel.querySelector('.rail-track i').style.width = `${percent}%`;
    panel.querySelector('.rail-track').setAttribute('aria-valuenow', percent);
    panel.querySelector('.reading-percentage').textContent = `${percent}%`;
    const cutoff = panel.getBoundingClientRect().top + panel.clientHeight * .42;
    let active = -1;
    chapters.forEach((el, i) => { if (el.getBoundingClientRect().top < cutoff) active = i; });
    panel.querySelectorAll('.rail nav a').forEach((a, i) => {
      a.classList.toggle('active', i === active);
      if (i === active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
      if (i === active) {
        const nav=a.parentElement;
        const offset=a.offsetTop-nav.offsetTop;
        if(offset<nav.scrollTop)nav.scrollTop=offset;
        else if(offset+a.offsetHeight>nav.scrollTop+nav.clientHeight)nav.scrollTop=offset+a.offsetHeight-nav.clientHeight;
      }
    });
  }
  function save() {
    try { sessionStorage.setItem('amv-book-positions', JSON.stringify(positions)); } catch { /* Restricted storage does not prevent navigation. */ }
  }
  for (const key of order) {
    const panel = books[key].panel;
    panel.scrollTop = Number(positions[key]) || 0;
    panel.addEventListener('scroll', () => {
      positions[key] = panel.scrollTop;
      updateProgress(key);
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 150);
    }, { passive: true });
  }
  addEventListener('pagehide', save);
  function showSpace(key, initial = false) {
    const outgoing = books[current].panel;
    const focusWasInside = outgoing.contains(document.activeElement);
    positions[current] = outgoing.scrollTop;
    current = key;
    const index = order.indexOf(key);
    track.style.transform = `translateX(${-100 * index}%)`;
    for (const name of order) {
      const active = name === key;
      books[name].panel.inert = !active;
      books[name].panel.setAttribute('aria-hidden', String(!active));
    }
    document.body.dataset.currentSpace = key;
    document.querySelectorAll('[data-space-link]').forEach(a => {
      if (a.dataset.spaceLink === key) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    controls.querySelector('.space-prev').disabled = index === 0;
    controls.querySelector('.space-next').disabled = index === 2;
    controls.querySelector('.space-prev').innerHTML = `<span class="direction-arrow" aria-hidden="true">←</span><span>${index ? labels[order[index - 1]] : 'Начало'}</span>`;
    controls.querySelector('.space-next').innerHTML = `<span>${index < 2 ? labels[order[index + 1]] : 'Конец'}</span><span class="direction-arrow" aria-hidden="true">→</span>`;
    controls.querySelector('.space-prev').setAttribute('aria-label', index ? `Перейти влево: ${labels[order[index - 1]]}` : 'Начало документа');
    controls.querySelector('.space-next').setAttribute('aria-label', index < 2 ? `Перейти вправо: ${labels[order[index + 1]]}` : 'Конец документа');
    controls.querySelectorAll('.space-map i').forEach((dot, i) => dot.classList.toggle('is-current', i === index));
    document.querySelector('#space-indicator').textContent = `${num(index + 1)} / 03 — ${labels[key]}`;
    skip.href = `#/${key}/contents`;
    document.title = `${labels[key]} — Amiverse Identity System`;
    if (focusWasInside && !initial) books[key].panel.focus({ preventScroll: true });
    if (!initial) {
      announcer.textContent = `Пространство ${labels[key]}. Вертикальная прокрутка — содержание, стрелки влево и вправо — направления.`;
      document.body.classList.add('space-transition');
      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(() => document.body.classList.remove('space-transition'), 650);
    }
    updateProgress(key);
  }
  function route(hash = location.hash, initial = false) {
    let [key, chapter] = hash.replace(/^#\/?/, '').split('/');
    // Keep previously shared chapter links useful after the architecture change.
    const legacy = { 'chapter-00': 'introduction', 'chapter-01': 'philosophy', 'chapter-02': 'architecture', 'chapter-03': 'language', 'chapter-04': 'identity', 'chapter-08': 'assets' };
    if (legacy[key] || key === 'contents' || key === 'cover') { chapter = legacy[key] || key; key = 'amiverse'; }
    if (key === 'chapter-07') { key = 'sezer'; chapter = 'reform'; }
    if (!books[key]) key = 'amiverse';
    showSpace(key, initial);
    if (key === 'amiverse') {
      const aliases={naming:'introduction',history:'introduction',mission:'philosophy',values:'philosophy',creative:'architecture',sezer:'architecture',logo:'identity',wordmark:'identity',symbol:'identity',versions:'identity',backgrounds:'identity',construction:'identity',clearspace:'identity',minimum:'identity',correct:'identity',incorrect:'identity',typography:'palette',colors:'palette',patterns:'graphics',mascot:'graphics',dynamic:'graphics',motion:'graphics',digital:'applications',social:'social',merch:'applications',advertising:'applications',closing:'assets'};
      chapter=aliases[chapter]||chapter;
    }
    if (chapter) {
      const target = document.getElementById(`${key}-${chapter}`);
      if (target && books[key].panel.contains(target)) {
        const panel = books[key].panel;
        panel.scrollTo({ top: panel.scrollTop + target.getBoundingClientRect().top - panel.getBoundingClientRect().top - (books[key].interactive && chapter!=='cover' && chapter!=='contents' ? panel.querySelector('.rail').offsetHeight : 0), behavior: initial || reducedMotion.matches ? 'instant' : 'smooth' });
      }
    }
  }
  function navigate(key) {
    if (key === current || !books[key]) return;
    history.pushState(null, '', `#/${key}`);
    route();
  }
  controls.querySelector('.space-prev').onclick = () => navigate(order[order.indexOf(current) - 1]);
  controls.querySelector('.space-next').onclick = () => navigate(order[order.indexOf(current) + 1]);
  document.addEventListener('click', event => {
    const assetLink = event.target.closest('a[download]');
    if (assetLink && location.protocol === 'file:' && !event.ctrlKey && !event.metaKey && event.button === 0) {
      const source = assetLink.getAttribute('href');
      const svg = window.AMV_SVG_DOWNLOADS?.[source];
      if (svg) {
        event.preventDefault();
        const bytes = Uint8Array.from(atob(svg), char => char.charCodeAt(0));
        const url = URL.createObjectURL(new Blob([bytes], { type: 'image/svg+xml;charset=utf-8' }));
        const temporaryLink = document.createElement('a');
        temporaryLink.href = url;
        temporaryLink.download = source.split('/').pop();
        document.body.append(temporaryLink);
        temporaryLink.click();
        temporaryLink.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        return;
      }
    }
    const link = event.target.closest('a[href^="#/"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const hash = link.getAttribute('href');
    if (location.hash !== hash) history.pushState(null, '', hash);
    route(hash);
    if (link === skip) books[current].panel.focus({ preventScroll: true });
  });
  addEventListener('hashchange', () => route());
  addEventListener('popstate', () => route());
  const interactive = target => target.closest('a,button,input,textarea,select,summary,[contenteditable]:not([contenteditable="false"]),[role="slider"],[role="tab"],[role="textbox"]');
  addEventListener('keydown', event => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.querySelector('dialog[open]') || interactive(event.target)) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    const next = order[order.indexOf(current) + (event.key === 'ArrowRight' ? 1 : -1)];
    if (next) { event.preventDefault(); navigate(next); }
  });
  addEventListener('keydown',event=>{if(event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey||event.target.closest('input,textarea,select,[contenteditable=true]'))return;const panel=books[current].panel;const steps={ArrowDown:120,ArrowUp:-120,PageDown:panel.clientHeight*.85,PageUp:-panel.clientHeight*.85};if(event.key in steps){event.preventDefault();panel.scrollBy({top:steps[event.key],behavior:reducedMotion.matches?'instant':'smooth'});}else if(event.key==='End'||event.key==='Home'){event.preventDefault();panel.scrollTo({top:event.key==='End'?panel.scrollHeight:0,behavior:reducedMotion.matches?'instant':'smooth'});}});
  books.sezer.panel.addEventListener('wheel',event=>{if(event.ctrlKey||Math.abs(event.deltaY)<=Math.abs(event.deltaX))return;event.stopPropagation();},{passive:true});
  const gestureBlocked = target => target.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[data-horizontal-scroll]');
  let wheelTotal = 0, wheelSign = 0, wheelAt = 0, wheelLock = 0, wheelSwitched = false;
  main.addEventListener('wheel', event => {
    if (event.ctrlKey || event.shiftKey || document.querySelector('dialog[open]') || Math.abs(event.deltaX) < 3 || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.35) return;
    if (gestureBlocked(event.target)) return;
    const now = performance.now();
    const sign = Math.sign(event.deltaX);
    if (now - wheelAt > 180 || sign !== wheelSign) { wheelTotal = 0; wheelSwitched = false; }
    wheelAt = now;
    wheelSign = sign;
    const next = order[order.indexOf(current) + sign];
    event.preventDefault();
    if (now < wheelLock || wheelSwitched || !next) return;
    wheelTotal += event.deltaX * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? main.clientWidth : 1);
    if (Math.abs(wheelTotal) >= 70) { wheelTotal = 0; wheelSwitched = true; wheelLock = now + 700; navigate(next); }
  }, { passive: false });
  let touch = null;
  main.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || gestureBlocked(event.target)) { touch = null; return; }
    const point = event.touches[0];
    touch = { x: point.clientX, y: point.clientY, at: performance.now() };
  }, { passive: true });
  main.addEventListener('touchend', event => {
    if (!touch || event.changedTouches.length !== 1) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.x, dy = point.clientY - touch.y;
    if (performance.now() - touch.at < 1000 && Math.abs(dx) >= 70 && Math.abs(dx) > Math.abs(dy) * 1.6) navigate(order[order.indexOf(current) + (dx < 0 ? 1 : -1)]);
    touch = null;
  }, { passive: true });
  main.addEventListener('touchcancel', () => { touch = null; }, { passive: true });
  document.querySelectorAll('[data-bg]').forEach(button => button.onclick = () => {
    const target = button.dataset.display || 'logo-display';
    const display=document.getElementById(target);
    display.classList.remove('dark','light','gray');
    display.classList.add(button.dataset.bg);
    document.querySelectorAll('[data-bg]').forEach(b => {
      if ((b.dataset.display || 'logo-display') === target) b.setAttribute('aria-pressed', String(b === button));
    });
  });
  const rfPreview = document.querySelector('[data-rf-preview]');
  const rfFiles = { color: 'reform-logo.svg', dark: 'reform-logo-dark.svg', white: 'reform-logo-white.svg' };
  function setRfBackground(background) {
    rfPreview.dataset.background = background;
    document.querySelectorAll('[data-rf-bg]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.rfBg === background)));
  }
  document.querySelectorAll('[data-rf-bg]').forEach(button => button.onclick = () => setRfBackground(button.dataset.rfBg));
  document.querySelectorAll('[data-rf-variant]').forEach(button => button.onclick = () => {
    const variant = button.dataset.rfVariant;
    rfPreview.dataset.variant = variant;
    rfPreview.querySelector('img').src = `assets/reform/objects/${rfFiles[variant]}`;
    document.querySelector('[data-rf-download]').href = `assets/reform/objects/${rfFiles[variant]}`;
    document.querySelectorAll('[data-rf-variant]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    setRfBackground(variant === 'dark' ? 'light' : 'dark');
  });
  document.querySelectorAll('[data-soul-bg]').forEach(button => button.onclick = () => {
    document.querySelector('.soul-logo-preview').dataset.soulBackground = button.dataset.soulBg;
    document.querySelectorAll('[data-soul-bg]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  });
  document.querySelectorAll('[data-color]').forEach(button => button.onclick = async () => {
    try { await navigator.clipboard.writeText(button.dataset.color); showToast(`${button.dataset.color} скопирован`); }
    catch { showToast(`Цвет: ${button.dataset.color}`); }
  });
  document.querySelector('#portfolio').onclick = () => document.querySelector('#portfolio-dialog').showModal();
  document.querySelector('#close-dialog').onclick = () => document.querySelector('#portfolio-dialog').close();
  // Move a wrapper so the original SVG and its entrance animation stay untouched.
  const wordmark = document.querySelector('#amiverse-cover .wordmark');
  const logoMotion = document.createElement('div');
  logoMotion.className = 'logo-motion';
  const logoFloat = document.createElement('div');
  logoFloat.className = 'logo-float';
  const oldLogo=wordmark.querySelector('img');
  const originalLogo=new DOMParser().parseFromString(AmiverseCoverSvg,'image/svg+xml').documentElement;originalLogo.classList.add('cover-vector');originalLogo.setAttribute('role','img');originalLogo.setAttribute('aria-label','Amiverse — оригинальный логотип');oldLogo.replaceWith(originalLogo);
  const logoGroup=document.createElementNS(originalLogo.namespaceURI,'g');const floatGroup=document.createElementNS(originalLogo.namespaceURI,'g');[...originalLogo.children].filter(e=>e.tagName!=='defs').forEach(e=>floatGroup.append(e));const floatAnimation=document.createElementNS(originalLogo.namespaceURI,'animateTransform');Object.entries({attributeName:'transform',type:'translate',values:'0 0;0 -7;0 0',dur:'8s',repeatCount:'indefinite',calcMode:'spline',keyTimes:'0;.5;1',keySplines:'.42 0 .58 1;.42 0 .58 1'}).forEach(([k,v])=>floatAnimation.setAttribute(k,v));floatGroup.append(floatAnimation);logoGroup.append(floatGroup);originalLogo.append(logoGroup);
  originalLogo.replaceWith(logoMotion);
  logoMotion.append(logoFloat);
  logoFloat.append(originalLogo);
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  let logoX = 0, logoY = 0, targetX = 0, targetY = 0, logoFrame = 0, previousTime = 0;
  function animateLogo(time) {
    const elapsed = previousTime ? Math.min(time - previousTime, 40) : 16;
    previousTime = time;
    const ease = 1 - Math.exp(-elapsed / 125);
    logoX += (targetX - logoX) * ease;
    logoY += (targetY - logoY) * ease;
    if (Math.abs(targetX - logoX) + Math.abs(targetY - logoY) < .02) {
      logoX = targetX; logoY = targetY;
      logoFrame = 0; previousTime = 0;
      logoMotion.style.willChange = '';
    } else logoFrame = requestAnimationFrame(animateLogo);
    const ratio=1893.18/Math.max(1,originalLogo.clientWidth);logoGroup.setAttribute('transform',`translate(${logoX*ratio} ${logoY*ratio})`);
  }
  function moveLogo(x, y) {
    targetX = x; targetY = y;
    if (!logoFrame) { logoMotion.style.willChange = ''; logoFrame = requestAnimationFrame(animateLogo); }
  }
  wordmark.addEventListener('pointermove', event => {
    if (!finePointer.matches || reducedMotion.matches || event.pointerType !== 'mouse') return;
    const bounds = wordmark.getBoundingClientRect();
    moveLogo(Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1)) * 8,
      Math.max(-1, Math.min(1, (event.clientY - bounds.top) / bounds.height * 2 - 1)) * 5);
  });
  wordmark.addEventListener('pointerleave', () => moveLogo(0, 0));
  books.amiverse.panel.addEventListener('scroll', () => moveLogo(0, 0), { passive: true });
  function stopLogo() {
    cancelAnimationFrame(logoFrame); logoFrame = 0; previousTime = 0;
    logoX = logoY = targetX = targetY = 0;
    logoMotion.style.transform = ''; logoMotion.style.willChange = '';logoGroup.removeAttribute('transform');if(reducedMotion.matches){originalLogo.pauseAnimations();originalLogo.setCurrentTime(0);}else originalLogo.unpauseAnimations();
  }
  reducedMotion.addEventListener('change', stopLogo);
  finePointer.addEventListener('change', stopLogo);
  addEventListener('blur', stopLogo);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopLogo(); });
  addEventListener('resize', () => updateProgress(current));
  stopLogo();
  // A refresh always returns to the AMIVERSE cover; first-open deep links still work.
  const refreshed = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if (refreshed) history.replaceState(null, '', '#/amiverse/cover');
  route(refreshed ? '#/amiverse/cover' : location.hash || '#/amiverse/cover', true);
  requestAnimationFrame(() => { main.classList.add('spaces-ready'); updateProgress(current); });
})();
