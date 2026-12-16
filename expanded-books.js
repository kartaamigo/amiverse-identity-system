/* Native 1920 × 1080 editorial spreads. Text comes from the author's supplied copy. */
window.ExpandedBooks = (() => {
  const A = BrandTexts.amiverse, S = BrandTexts.soulart;
  const esc = s => s.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
  function md(source) {
    const blocks = source.trim().split(/\n\s*\n/);
    const inline = s => esc(s).replace(/\*\*\*(.*?)\*\*\*/g,'<em>$1</em>').replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\*(.*?)\*/g,'<em>$1</em>').replace(/`(.*?)`/g,'<code>$1</code>');
    return blocks.map(block => {
      if (block.startsWith('|')) {
        const rows=block.split('\n').filter(l=>!/^\|[\s:|-]+\|$/.test(l)).map(l=>l.split('|').slice(1,-1).map(s=>s.trim()));
        return '<table>'+rows.map((r,i)=>'<tr>'+r.map(c=>`<${i?'td':'th'}>${inline(c)}</${i?'td':'th'}>`).join('')+'</tr>').join('')+'</table>';
      }
      if (/^- /m.test(block)) return '<ul>'+block.split('\n').map(l=>'<li>'+inline(l.replace(/^- /,''))+'</li>').join('')+'</ul>';
      return '<p>'+inline(block.replace(/^#+\s*/gm,'').replace(/\n/g,' '))+'</p>';
    }).join('');
  }
  const copy = (brand, index) => md((brand === 'soulart' ? S : A)[String(index).padStart(2,'0')].body);
  const image = (name, alt, cls='') => `<img class="${cls}" src="assets/${name}" alt="${alt}" draggable="false">`;
  const logo = (cls='') => image('amiverse-logo.svg','AMIVERSE — оригинальный логотип',`av-logo ${cls}`);
  const symbol = (cls='') => image('amiverse-symbol.svg','AMIVERSE — фирменный символ',`av-symbol ${cls}`);
  const wordmark = (cls='') => image('amiverse-wordmark.svg','AMIVERSE — текстовая версия',`av-logo ${cls}`);
  const soul = () => image('soulart/soulart-logo.svg','SoulArt — авторский логотип','av-soul-logo');
  const soulSymbol = () => image('soulart/soulart-symbol.svg','SoulArt — авторский персонаж','sb-symbol');
  const soulWordmark = () => image('soulart/soulart-wordmark.svg','SoulArt — оригинальный леттеринг','sb-wordmark');
  const reform = () => image('reform/objects/reform-logo.svg','RE:FORM — авторский логотип','av-reform-logo');
  const forms = [
    'M260 28C360 2 465 50 480 143C495 236 442 308 355 351C268 394 166 410 91 352C16 294 0 209 44 131C88 53 160 54 260 28Z',
    'M260 28C337 65 487 24 480 143C473 262 465 329 355 351C245 373 185 277 91 352C-3 427 4 200 44 131C84 62 183-9 260 28Z',
    'M260 28C338 8 386 69 480 143C574 217 425 280 355 351C285 422 115 379 91 352C67 325 73 196 44 131C15 66 182 48 260 28Z',
    'M260 28C352-13 477 71 480 143C483 215 422 375 355 351C288 327 152 441 91 352C30 263-22 187 44 131C110 75 168 69 260 28Z'
  ];
  const blob = (variant=0, cls='', eyes=false) => `<svg class="av-blob ${cls}" viewBox="0 0 520 420" aria-hidden="true"><path d="${forms[variant]}"/>${eyes?'<g class="av-eyes"><path d="M205 173l30 32m-31 0l32-32M299 189l30 32m-31 0l32-32"/></g>':''}</svg>`;
  const tags = values => `<div class="av-keywords">${values.map(v=>`<span>${v}</span>`).join('')}</div>`;
  const note = text => `<p class="av-note">${text}</p>`;
  const split = (body, art, cls='') => `<div class="av-split ${cls}"><div class="av-prose">${body}</div><div class="av-art">${art}</div></div>`;
  const statement = (text, body, art='') => `<div class="av-statement"><div class="av-big-statement">${text}</div><div class="av-prose">${body}</div>${art}</div>`;
  const demo = (art, caption='', cls='') => `<figure class="av-demo ${cls}">${art}${caption?`<figcaption>${caption}</figcaption>`:''}</figure>`;
  const assets = `<div class="av-downloads"><a href="assets/amiverse-logo.svg" download>Логотип SVG ↓</a><a href="assets/amiverse-wordmark.svg" download>Леттеринг SVG ↓</a><a href="assets/amiverse-symbol.svg" download>Символ SVG ↓</a><a href="assets/amiverse-lockup.svg" download>Авторский исходник ↓</a></div>`;
  const palettes = [
    ['#101010','Основной чёрный','16 · 16 · 16','0 · 0 · 0 · 94'],
    ['#FFFFFF','Основной белый','255 · 255 · 255','0 · 0 · 0 · 0'],
    ['#F5F2ED','Дополнительный светлый','245 · 242 · 237','0 · 1 · 3 · 4'],
    ['#BFBFBF','Нейтральный серый','191 · 191 · 191','0 · 0 · 0 · 25']
  ];
  function spread(number,title,slug,html,options={}) {
    const node=document.createElement('section');
    node.className=`chapter av-chapter ${options.soul?'sb-chapter':''}`;
    node.dataset.page=number;
    node.dataset.slug=slug;
    const dark=options.soul?false:number%2===1;
    node.innerHTML=`<div class="av-sheet"><div class="av-page ${dark?'av-dark':'av-light'} ${options.className||''}" data-format="1920 × 1080"><div class="chapter-meta av-page-meta"><span>${options.soul?'SoulArt':'AMIVERSE'} / ${String(number).padStart(2,'0')}</span><span>${options.soul?'Творческая айдентика':'Система идентичности'} / Проект 1.0</span></div><div class="av-page-body"><div class="chapter-heading av-heading"><span class="sr-only">${String(number).padStart(2,'0')}</span><h2>${title}</h2></div>${html}</div><div class="av-page-footer"><span>${options.soul?'Искусство — часть меня.':'Одна вселенная. Множество форм.'}</span><span>${String(number).padStart(2,'0')} / ${options.soul?'23':'35'}</span></div></div></div>`;
    return node;
  }
  function amiverse() {
    return [
      spread(2,'История AMIVERSE','history',split(copy('amiverse',3),`<div class="av-naming"><span>AMI</span><em>VERSE</em><p>Amigo + Universe<br>Вселенная Амиго</p></div>`)+note('Название соединяет часть авторского псевдонима и идею вселенной.')),
      spread(3,'Философия вселенной','philosophy',statement('Одна<br>вселенная.<br><em>Множество форм.</em>',copy('amiverse',4),symbol('av-ghost-hand')),{className:'av-manifest'}),
      spread(4,'Миссия и ценности','values',`<div class="av-mission">${copy('amiverse',5)}</div><div class="av-values">${[['Свобода','Самовыражение без творческих границ.'],['Индивидуальность','Сохранение собственного характера.'],['Развитие','Готовность меняться и создавать новое.'],['Эксперимент','Исследование неизвестных возможностей.'],['Связь','Диалог между творчеством и технологиями.'],['Многообразие','Право на разные формы и проявления.']].map(([a,b],i)=>`<div><span>0${i+1}</span><h3>${a}</h3><p>${b}</p></div>`).join('')}</div>`),
      spread(5,'Архитектура бренда','architecture',`<div class="av-architecture"><div class="av-architecture-root">${logo()}<p>Объединяющая авторская вселенная</p></div><div class="av-architecture-branches"><div><span>Творческая личность</span><h3>Картавый Амиго</h3><a href="#/soulart">${soul()}<small>Дизайн и искусство / Открыть SoulArt</small></a></div><div><span>Цифровая личность</span><h3>Sezer</h3><a href="#/sezer">${reform()}<small>Технологический бренд / Открыть RE:FORM</small></a></div></div></div>`),
      spread(6,'Творческое направление','creative',split(copy('amiverse',8),soul()+tags(['Картавый Амиго','SoulArt','Искусство','Дизайн','Фотография'])),{className:'av-creative'}),
      spread(7,'Технологическое направление','digital',split(copy('amiverse',9),reform()+tags(['Sezer','RE:FORM','Разработка','Цифровые продукты']))),
      spread(8,'Айдентика в движении','dynamic',`<div class="av-form-sequence">${forms.slice(0,3).map((_,i)=>blob(i,'',i===1)).join('')}</div><div class="av-prose av-bottom-copy">${copy('amiverse',22)}<p>Пластика вторичной графики меняется. Основной логотип сохраняет авторские контуры и пропорции.</p></div>`),
      spread(9,'Основной логотип','identity',`<div class="display dark av-primary-demo" id="logo-display">${logo()}<span class="display-note">Авторские контуры / Без перерисовки</span></div><div class="controls av-logo-controls"><span>Фон демонстрации</span><button data-bg="dark" aria-pressed="true">Тёмный</button><button data-bg="light" aria-pressed="false">Светлый</button><button data-bg="gray" aria-pressed="false">Серый</button><a href="assets/amiverse-logo.svg" download>Скачать SVG ↓</a></div><div class="av-prose av-short-copy">${copy('amiverse',11)}</div>`),
      spread(10,'Текстовая версия','wordmark',demo(wordmark(),'Самостоятельный авторский леттеринг')+`<div class="av-prose av-short-copy"><p>Текстовая версия подходит для вытянутых композиций, подписи автора и компактных носителей. Рисунок букв используется как готовый вектор: его нельзя набирать похожим шрифтом или собирать заново.</p></div><div class="av-downloads"><a href="assets/amiverse-wordmark.svg" download>Скачать леттеринг SVG ↓</a></div>`),
      spread(11,'Самостоятельный символ','symbol',`<div class="av-symbol-layout"><div class="av-prose">${copy('amiverse',12)}<a class="av-inline-link" href="assets/amiverse-symbol.svg" download>Скачать знак SVG ↓</a></div><div><div class="display dark" id="amiverse-symbol-display">${symbol()}</div><div class="controls"><button data-bg="dark" data-display="amiverse-symbol-display" aria-pressed="true">Тёмный</button><button data-bg="light" data-display="amiverse-symbol-display" aria-pressed="false">Светлый</button><button data-bg="gray" data-display="amiverse-symbol-display" aria-pressed="false">Серый</button></div></div></div>`),
      spread(12,'Создавать. Чувствовать. Быть.','meaning',`<div class="av-symbol-meaning">${symbol()}<div class="av-meaning-one"><strong>Рука</strong><p>Создание, взаимодействие<br>и присутствие автора.</p></div><div class="av-meaning-two"><span class="av-crosses">× ×</span><strong>Глаза-крестики</strong><p>Характер, узнаваемость<br>и самостоятельная жизнь символа.</p></div></div>`),
      spread(13,'Основная чёрная версия','positive',demo(logo(),'Чёрный логотип / Светлая поверхность','av-positive')+note('Основная позитивная версия сохраняет контраст, рисунок леттеринга и характер символа.')),
      spread(14,'Инверсная белая версия','negative',demo(logo(),'Белый логотип / Тёмная поверхность','av-negative')+note('Инверсия меняет цвет, сохраняя исходные контуры. Глаза-крестики остаются различимыми.')),
      spread(15,'Монохром и адаптация','versions',`<div class="av-versions"><div>${logo()}<p>Основная монохромная версия</p></div><div>${symbol()}<p>Компактный символ</p></div><div class="av-adaptive">${symbol()}<p>Адаптивный акцент / Проект</p></div></div><div class="av-prose av-short-copy"><p>AMIVERSE сохраняет монохромную основу. Акцентный цвет может связывать коммуникацию с внутренним направлением. Цветовые адаптации проходят отдельное утверждение; геометрия основного логотипа остаётся неизменной.</p></div>`),
      spread(16,'Логотип и фон','backgrounds',`<div class="av-background-grid">${['white','black','canvas','grey'].map(t=>`<div class="av-bg-${t}">${logo()}<span>${{white:'#FFFFFF',black:'#101010',canvas:'#F5F2ED',grey:'#BFBFBF'}[t]}</span></div>`).join('')}</div>`+note('Для сложного изображения используйте спокойную контрастную область или однотонную подложку.')),
      spread(17,'Сетка и пропорции','construction',`<div class="av-construction"><div class="av-grid-overlay"></div>${logo()}<span class="av-width-label">Ширина / высота ≈ 3,63</span><span class="av-baseline-label">Исходный вектор / Единый масштаб</span></div><div class="av-prose av-short-copy"><p>Сетка фиксирует границы и положение готового рисунка. Органический леттеринг не следует заново строить по геометрическим модулям. Масштабирование выполняется для всей композиции одновременно.</p></div>`),
      spread(18,'Охранное поле','clearspace',`<div class="av-clearspace"><span class="av-space-label">1X</span><div>${logo()}</div><span>1X</span></div><div class="av-prose av-short-copy">${copy('amiverse',14)}</div>`+note('Проект правила: X — габарит одного глаза-крестика. Принцип проверяется на исходном векторе перед утверждением.')),
      spread(19,'Минимальный размер','minimum',`<div class="av-minimum"><div>${logo()}<strong>180 px</strong><span>Полный логотип</span></div><div>${wordmark()}<strong>120 px</strong><span>Текстовая версия</span></div><div>${symbol()}<strong>24 px</strong><span>Самостоятельный символ</span></div></div><div class="av-prose av-short-copy">${copy('amiverse',15)}<p>Показанные размеры — проектные ориентиры для проверки, а не утверждённые нормативы. Для печати размер уточняется по материалу и технологии производства.</p></div>`),
      spread(20,'Правильное использование','correct',`<div class="av-correct-grid"><div>${logo()}<p>Единая композиция</p></div><div>${symbol()}<p>Читаемые детали</p></div><div>${wordmark()}<p>Авторский рисунок букв</p></div></div><div class="av-prose av-short-copy">${copy('amiverse',16)}</div>`),
      spread(21,'Сохраняйте характер','incorrect',`<div class="av-dont-list">${['Произвольное растяжение и сжатие','Изменение букв и композиции','Добавление теней, градиентов и обводок','Неконтрастные цветовые сочетания','Произвольное изменение глаз-крестиков','Нарушение охранного поля'].map((s,i)=>`<div><span>×</span><p>${s}</p><small>0${i+1}</small></div>`).join('')}</div>`),
      spread(22,'Цветовая система','palette',`<div class="av-palette">${palettes.map(([hex,title,rgb,cmyk])=>`<button data-color="${hex}" style="--chip:${hex};--chip-ink:${hex==='#101010'?'#fff':'#101010'}"><span>${title}</span><strong>${hex}</strong><small>RGB ${rgb}<br>CMYK ${cmyk}</small><span class="av-copy-caption">Скопировать HEX</span></button>`).join('')}</div>`+note('CMYK указан как ориентир по формульному пересчёту. Печатные значения подготавливаются под профиль и условия типографии.')),
      spread(23,'Общий мир. Разные цвета.','palette-adaptation',`<div class="av-palette-branches"><div><h3>AMIVERSE</h3><div class="av-color-stripe">${palettes.map(p=>`<i style="background:${p[0]}"></i>`).join('')}</div><p>Нейтральная объединяющая система.</p></div><div><h3>SoulArt</h3><div class="av-color-stripe"><i style="background:#FFF7EE"></i><i style="background:#FF6A00"></i><i style="background:#181312"></i><i style="background:#C7C7C7"></i></div><p>Творчество, тепло и ручная графика.</p></div><div><h3>RE:FORM</h3><div class="av-color-stripe"><i style="background:#101010"></i><i style="background:#F2F2F2"></i><i style="background:#FF6A00"></i><i style="background:#9A8CFF"></i></div><p>Технологии, контраст и цифровая среда.</p></div></div>`+note('Палитра AMIVERSE не заменяет фирменные палитры внутренних направлений.')),
      spread(24,'Типографика','typography',`<div class="av-type-system"><div><h3>Inter</h3><p>Основная информация.<br>Структура и читаемость.</p><span>Аа Бб Вв<br>0123456789</span></div><div class="av-serif"><h3>Playfair Display Italic</h3><p>Философские акценты.<br>Эмоция и пластика.</p><span>Множество<br>проявлений.</span></div><div class="av-mono"><h3>IBM Plex Mono</h3><p>Технические подписи.<br>Навигация и нумерация.</p><span>AMV / 001<br>1920 × 1080</span></div></div>`+note('Проект типографической системы. Авторский леттеринг логотипа остаётся самостоятельным вектором.')),
      spread(25,'Графика без фиксированной формы','language',`<div class="av-forms-gallery">${blob(0)}${blob(1)}${blob(2)}</div><div class="av-language-notes"><p><strong>Органическая графика</strong><br>Пятна, капли, кресты и звёзды соединяют структуру с живым жестом.</p><p><strong>Low Poly</strong><br>Общий авторский язык 3D-графики и персонажей. Исходные примеры будут добавлены.</p><p><strong>Hand Drawn / Pixel Art</strong><br>Рисованная эстетика SoulArt и цифровая эстетика Sezer / RE:FORM.</p></div>`),
      spread(26,'Система трансформации','transformation',`<div class="av-form-sequence av-four">${forms.map((_,i)=>`<div>${blob(i)}<span>0${i+1}</span></div>`).join('')}</div><div class="av-prose av-short-copy"><p>Графические элементы могут менять силуэт, объединяться и выходить за границы композиции. Система сохраняет плавные сопряжения, цельный контур и высокий контраст.</p><p>Трансформируются вторичные формы и иллюстрации. Основной логотип воспроизводится из исходного файла.</p></div>`),
      spread(27,'Фирменные паттерны','patterns',`<div class="av-pattern">${Array.from({length:12},(_,i)=>symbol(i%3===0?'av-pattern-large':'')).join('')}</div><div class="av-pattern-caption av-prose">${copy('amiverse',24)}</div>`),
      spread(28,'Символ как маскот','mascot',`<div class="av-mascot-states"><div>${symbol()}<span>Авторский символ</span></div><div>${blob(1,'',true)}<span>Исследование формы</span></div><div>${blob(2,'',true)}<span>Игровое состояние</span></div></div><div class="av-prose av-short-copy"><p>Глаза-крестики превращают абстрактную пластику в персонажа. В коммуникациях могут появляться новые силуэты, эмоции и состояния.</p><p>Экспериментальные маскоты — отдельная иллюстративная линия. Они не заменяют основной фирменный знак. Новые состояния согласуются с автором.</p></div>`),
      spread(29,'Движение продолжает форму','motion',`<div class="av-motion-layout"><div class="av-prose">${copy('amiverse',23)}<p>Переходы сохраняют читаемость текста. Размытие и резкие скачки исключаются. При уменьшенном движении используется статичное состояние.</p><button class="av-motion-button" data-morph-trigger>Запустить переход</button></div><svg class="av-motion-svg" viewBox="0 0 520 420" aria-label="Демонстрация плавной трансформации вторичной графики"><path d="${forms[0]}"><animate attributeName="d" dur="2s" values="${forms[0]};${forms[1]};${forms[0]}" begin="indefinite" fill="freeze"/></path></svg></div>`),
      spread(30,'Вместе — сохраняя себя','cobrand',`<div class="av-cobrand-main">${logo()}</div><div class="av-cobrand-pair">${soul()}${image('reform/objects/reform-logo-dark.svg','RE:FORM','av-reform-logo')}</div><div class="av-prose av-short-copy"><p>AMIVERSE обозначает принадлежность к авторской вселенной. SoulArt и RE:FORM сохраняют собственную композицию, цвета и охранные поля.</p><p>Логотипы не сливаются в новый знак. Их оптические размеры уравновешиваются, между ними сохраняется свободное пространство.</p></div>`),
      spread(31,'Цифровая среда','interfaces',`<div class="av-site-mockup"><div><span>SoulArt</span><strong>AMIVERSE</strong><span>Sezer</span></div><section>${logo()}<p>Одна вселенная.<br><em>Множество форм.</em></p><span>Листайте в стороны ↔</span></section></div><div class="av-prose av-interface-copy">${copy('amiverse',25)}</div>`),
      spread(32,'Социальные сети','social',`<div class="av-social"><div class="av-social-square">${symbol()}<strong>Каждая<br>идея —<br>новый мир.</strong><span>AMIVERSE / 1080 × 1080</span></div><div class="av-social-portrait">${blob(1)}<strong>Меняться.<br>Создавать.<br>Оставаться<br><em>собой.</em></strong><span>AMIVERSE / 1080 × 1350</span></div><div class="av-social-story">${symbol()}<strong>Всё<br>начинается<br>с тебя.</strong><span>AMIVERSE / 1080 × 1920</span></div></div>`+note('Дизайн-концепты носителей: единая пластика, контрастная типографика, свободное поле.')),
      spread(33,'Мерч и полиграфия','merch',`<div class="av-merch"><svg viewBox="0 0 680 650" class="av-shirt" aria-label="Концепт футболки AMIVERSE"><path d="M180 60L250 20Q340 100 430 20L500 60L650 190L555 310L490 260L500 620L180 620L190 260L125 310L30 190Z"/><image href="assets/amiverse-logo.svg" x="220" y="170" width="240" height="100"/></svg><div class="av-merch-right"><div class="av-business-card">${logo()}<span>Картавый Амиго<br>Творчество и технологии</span></div><div class="av-sticker">${symbol()}<span>Стикер / Контурная вырубка</span></div></div></div>`+note('Дизайн-концепты. Производственные макеты, вылеты и цветовые профили подготавливаются под конкретный носитель.')),
      spread(34,'В пространстве города','advertising',`<div class="av-advertising"><div class="av-poster">${symbol()}<strong>Для любой<br>версии<br><em>тебя.</em></strong>${wordmark()}</div><div class="av-banner">${logo()}<strong>Одной формы<br>недостаточно.</strong>${blob(2)}<span>AMIVERSE / Пространство возможностей</span></div></div>`+note('Макеты рекламных носителей / Концепция композиций.')),
      spread(35,'Вселенная продолжается','assets',statement('Одна вселенная.<br>Разные личности.<br><em>Бесконечные возможности.</em>','<p>AMIVERSE — пространство возможностей.</p>'+assets, symbol('av-closing-hand')),{className:'av-closing'})
    ];
  }
  function soulart() {
    const titles=['О бренде','История создания','Философия','Миссия','Ценности','Характер бренда','Основной логотип','Фирменный знак','Версии логотипа','Охранное поле','Минимальный размер','Правильное использование','Недопустимое использование','Цветовая палитра','Типографика','Фирменная графика','Паттерны','Маскот','Кастомизация персонажа','Фирменные носители','Место в AMIVERSE','Искусство — часть меня'];
    const slugs=['about','history','philosophy','mission','values','character','logos','symbol','versions','clearspace','minimum','correct','incorrect','palette','typography','graphics','patterns','mascot','customization','applications','architecture','assets'];
    return titles.map((title,i)=>{
      const n=i+1;let body=copy('soulart',n);let html;
      if(n===7)html=`<div class="soul-logo-preview" data-soul-background="cream">${soul()}</div><div class="controls"><button data-soul-bg="cream" aria-pressed="true">Фирменная поверхность</button><button data-soul-bg="white" aria-pressed="false">Белый</button><a href="assets/soulart/soulart-logo.svg" download>Скачать SVG ↓</a></div><div class="av-prose av-short-copy">${body}</div>`;
      else if(n===8)html=split(body,`<div class="sb-symbol-demo">${soulSymbol()}<a href="assets/soulart/soulart-symbol.svg" download>Скачать знак SVG ↓</a></div>`);
      else if(n===9)html=split(body,`<div class="sb-variant-stack">${soulWordmark()}${soulSymbol()}<p>Из исходника: полный логотип, леттеринг, знак.<br>Монохромные и инверсные версии требуют подготовки и утверждения.</p></div>`);
      else if(n===14)html=`<div class="sb-palette">${[['#FFF7EE','Canvas','Творческое пространство'],['#FF6A00','Creative Orange','Энергия и вдохновение'],['#181312','Ink Black','Контраст и графика'],['#C7C7C7','Soft Grey','Баланс и нейтральность']].map(([hex,name,desc])=>`<button data-color="${hex}" style="background:${hex};color:${hex==='#181312'?'#FFF7EE':'#181312'}"><span>${name}</span><strong>${hex}</strong><p>${desc}</p><small>Скопировать HEX</small></button>`).join('')}</div>`+note('Оригинальный цвет волос сохраняется во всех полноцветных версиях персонажа. Палитра — проект из авторского текста.');
      else if(n===5)html=`<div class="av-prose sb-values">${body}</div>${blob(1,'sb-side-blob')}`;
      else if(n===13)html=`<div class="av-prose sb-dont">${body}</div><div class="sb-large-cross">×</div>`;
      else if(n===16)html=split(body,`<div class="sb-graphic-parts">${image('soulart/soulart-star.svg','Авторская звезда SoulArt')}${image('soulart/soulart-stroke.svg','Оранжевый мазок SoulArt')}<p>Элементы выделены из исходного логотипа.<br>Другие иллюстрации развивают ту же ручную пластику.</p></div>`);
      else if(n===17)html=split(body,`<div class="sb-native-pattern">${Array.from({length:6},()=>image('soulart/soulart-star.svg','')).join('')}${soulSymbol()}</div>`);
      else if(n===18||n===19)html=split(body,`<div class="sb-symbol-demo">${soulSymbol()}<p>Авторская основа персонажа.<br>Новые эмоции и позы создаются отдельными иллюстрациями.</p></div>`);
      else if(n===20)html=split(body,`<div class="sb-poster">${soul()}<strong>Творчество<br>как способ<br><em>быть собой.</em></strong><span>SoulArt / Концепт носителя</span></div>`);
      else if(n===21)html=split(body,`<div class="sb-universe">${logo()}<span>Картавый Амиго</span>${soul()}<a href="#/amiverse/architecture">Архитектура AMIVERSE ↗</a></div>`);
      else if(n===22)html=statement('Искусство —<br>часть того,<br><em>кто я есть.</em>','<p>Творчество как способ быть собой.</p><div class="av-downloads"><a href="assets/soulart/soulart-logo.svg" download>Логотип SVG ↓</a><a href="assets/soulart/soulart-symbol.svg" download>Персонаж SVG ↓</a><a href="assets/soulart/soulart-wordmark.svg" download>Леттеринг SVG ↓</a><a href="assets/soulart-logo.ai" download>Авторский AI ↓</a></div>',soul());
      else if(n===1||n===2||n===3||n===4||n===6)html=split(body,n===2?'<div class="sb-origin"><span>Картавый<br>Амиго</span><b>↓</b>'+soul()+'</div>':soul()+`<span class="sb-margin-word">${['','Создавать','Чувствовать','Исследовать','Быть собой','Жить','Искренне'][n]}</span>`);
      else html=split(body,`<div class="sb-process-art">${soul()}<span class="sb-drawn-star">✧</span><i></i><p>${n===8||n===18||n===19?'Персонаж — авторский образ.<br>Новые состояния рисуются отдельно.':n===9?'Векторные версии готовятся из авторского исходника.':n===10?'X — высота строчной буквы.<br>Предлагаемая единица охранного поля.':n===11?'Читаемый леттеринг.<br>Различимый персонаж.':n===15?'Inter / Montserrat / Brush Script<br>Проект типографической системы.':'Живая линия.<br>Собственный характер.'}</p></div>`);
      return spread(n+1,title,slugs[i],html,{soul:true,className:`sb-page sb-page-${n}`});
    });
  }
  function install(books) {
    books.amiverse.chapters=amiverse();books.amiverse.slugs=books.amiverse.chapters.map(n=>n.dataset.slug);books.amiverse.expanded=true;
    books.amiverse.titleLines='Одна вселенная.<br><em>Множество форм.</em>';
    books.amiverse.copy='Полная система авторской вселенной: 35 разворотов о творчестве, технологиях и изменяемой айдентике.';
    books.soulart.chapters=soulart();books.soulart.slugs=books.soulart.chapters.map(n=>n.dataset.slug);books.soulart.expanded=true;
    books.soulart.copy='Картавый Амиго и SoulArt: история, философия, авторская графика и принципы айдентики.';
  }
  function activate() {
    const observer=new ResizeObserver(entries=>entries.forEach(({target,contentRect})=>{
      const mobile=matchMedia('(max-width:750px)').matches;
      target.style.setProperty('--av-scale',mobile?'1':String(contentRect.width/1920));
      target.style.setProperty('--av-page-height',mobile?'auto':`${contentRect.width*1080/1920}px`);
    }));
    document.querySelectorAll('.av-sheet').forEach(n=>observer.observe(n));
    document.querySelectorAll('[data-morph-trigger]').forEach(button=>button.onclick=()=>{
      const path=button.closest('.av-motion-layout').querySelector('.av-motion-svg path');
      if(matchMedia('(prefers-reduced-motion:reduce)').matches){path.setAttribute('d',forms[1]);return;}
      path.querySelector('animate').beginElement();
    });
  }
  return {install,activate};
})();
