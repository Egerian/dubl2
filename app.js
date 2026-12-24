{
/* ====== ЗДЕСЬ ВПИСЫВАЕТСЯ НЕДОСТАЮЩЕЕ ====== */
const SITE = {
  telegram: '',          // имя в Telegram без @, например 'dubl2_video'
  bot: '',               // имя бота для бесплатной пробы без @, например 'dubl2_proba_bot'. Пусто: кнопки нет
  email: '',             // почта, например 'zakaz@example.ru'
  phone: '',             // телефон, например '+7 900 000-00-00'
  pay: '',               // ссылка на страницу оплаты из платёжного сервиса
  legal: '',             // реквизиты: ИП или самозанятый, ИНН
  promo: 30,             // скидка на первый заказ в процентах, 0 выключает акцию
  promoFrom: 3000,       // скидка действует на заказ от этой суммы (по цене без скидки)
  fullhd: 2,             // во сколько раз дороже ролик в Full HD, 0 убирает этот выбор
  greet: 990,            // поздравление по шаблону, до 15 секунд: цена в рублях, 0 убирает раздел
  setup: 15000,          // установка программы: разовая цена в рублях
  prices: {              // цены «от» в рублях: 15 секунд, 30 секунд, 1 минута
    face:  [4400, 8800, 17600],
    hero:  [4400, 8800, 17600],
    voice: [1900, 3600, 7100],
    film:  [2400, 4800, 9500],
    edit:  [1900, 1900, 1900]
  }
};
/* =========================================== */

const JOBS = [
  { id:'face',  name:'Замена лица', person:1, give:'Видео и 3–5 фото человека', get:'То же видео с новым лицом. Остальных людей в кадре не трогаем.', cost:'Длина ролика, сколько лиц менять, есть ли крупные планы' },
  { id:'hero',  name:'Замена всего героя', person:1, give:'Видео и картинка героя: человек, зверь, мультяшный персонаж', get:'Новый герой повторяет движения прежнего. Фон остаётся.', cost:'Длина ролика, сколько героев менять' },
  { id:'voice', name:'Новый голос', person:1, give:'Видео или текст и запись голоса, на который меняем', get:'Те же слова другим голосом или озвучка по вашему тексту.', cost:'Минуты речи и число говорящих' },
  { id:'film',  name:'Ролик с нуля', give:'Идея в двух-трёх фразах', get:'Сценарий, сцены, голос, музыка и готовый смонтированный файл.', cost:'Число сцен и героев, нужна ли речь' },
  { id:'edit',  name:'Обработка видео', give:'Ваши файлы и пожелания', get:'Обрезанное и склеенное видео с музыкой и подписями, в вертикальном или обычном формате.', cost:'Сколько исходного видео и сколько правок' }
];
const TOOL = { id:'setup', name:'Установка программы' };
const GREET = { id:'greet', name:'Поздравление по шаблону' };
const ALL = [...JOBS, ...(SITE.greet > 0 ? [GREET] : []), TOOL];
const $ = id => document.getElementById(id);

/* ---------- рисунок ---------- */
const G='#00B140', GD='#008F34', K='#0E1311';
const crosses = [[70,120],[190,70],[190,230],[70,300],[540,70],[655,130],[560,250],[660,320],[70,470],[655,480]]
  .map(([x,y])=>`<path d="M${x-9} ${y}h18M${x} ${y-9}v18"/>`).join('');
const studio = `<rect width="720" height="600" fill="${G}"/><g stroke="${GD}" stroke-width="5">${crosses}</g>
  <path d="M130 600C140 490 210 440 330 418V350C290 300 280 160 330 120 400 70 520 110 510 240 505 300 480 350 460 370V418C580 440 660 500 672 600Z" fill="${GD}"/>`;
const hills = `<rect width="720" height="600" fill="#DDE2DE"/><circle cx="560" cy="130" r="58" fill="#fff"/>
  <path d="M0 330 110 190 190 280 300 120 430 300 520 220 720 400V600H0Z" fill="#A9B2AC"/>
  <path d="M300 120 252 190 285 214 306 196 330 222 352 192Z" fill="#fff"/><path d="M110 190 78 231 104 248 122 232 142 226Z" fill="#fff"/>
  <path d="M0 430 150 340 330 440 520 350 720 450V600H0Z" fill="#6C766F"/>
  <g fill="#333B37"><path d="M40 520 72 400 104 520ZM92 540 118 440 146 540ZM600 540 634 410 668 540ZM660 550 688 450 716 550Z"/></g>
  <path d="M0 510 720 480V600H0Z" fill="#F4F6F4"/>`;
const jacket = `<path d="M92 600C98 500 165 455 288 428H432C555 455 622 500 628 600Z" fill="#333B37"/>
  <path d="M432 428C555 455 622 500 628 600H470C482 540 470 480 432 428Z" fill="#1D2420"/>
  <path d="M296 426 360 520 424 426Z" fill="#fff"/><path d="M288 428 268 470 312 492 340 600H380L408 492 452 470 432 428 360 528Z" fill="#475049"/>
  <path d="M360 528 340 600H380Z" fill="#fff"/>`;
const neck = (a,b)=>`<path d="M308 350V430Q360 480 412 430V350Z" fill="${a}"/><path d="M308 372Q360 420 412 366V398Q360 436 308 404Z" fill="${b}"/>`;
const skull = (a,b)=>`<ellipse cx="262" cy="256" rx="17" ry="28" fill="${b}"/><ellipse cx="458" cy="256" rx="17" ry="28" fill="${b}"/>
  <path d="M266 226C266 146 302 112 360 112S454 146 454 226C454 318 414 392 360 392S266 318 266 226Z" fill="${a}"/>
  <path d="M400 118C438 134 454 170 454 226 454 318 414 392 360 392 404 350 424 290 420 222 418 180 414 146 400 118Z" fill="${b}"/>`;
const hair = `<path d="M254 236C236 128 288 72 368 72 452 72 486 134 466 236 460 204 450 186 438 172 396 184 336 178 304 152 284 172 264 196 254 236Z" fill="#151A18"/><path d="M288 118C312 90 350 82 388 88 350 92 320 106 300 134Z" fill="#475049"/>`;
const faceOld = `<g fill="none" stroke="${K}" stroke-linecap="round"><path d="M296 214Q318 202 338 212M384 212Q404 202 426 214" stroke-width="8"/><path d="M360 238Q352 276 350 288 360 296 372 290" stroke-width="5"/><path d="M322 328Q360 356 400 326" stroke-width="7"/></g>
  <g fill="#fff"><ellipse cx="318" cy="240" rx="16" ry="10"/><ellipse cx="404" cy="240" rx="16" ry="10"/></g><g fill="${K}"><circle cx="320" cy="240" r="8"/><circle cx="406" cy="240" r="8"/></g>`;
const faceNew = `<path d="M268 262C284 306 312 298 360 298S438 306 452 262C454 336 420 396 360 398S266 336 268 262Z" fill="#2A312D"/>
  <path d="M328 330Q360 318 394 330 378 350 360 350T328 330Z" fill="#fff"/>
  <g fill="none" stroke="${K}" stroke-linecap="round"><path d="M292 200 340 206M382 206 430 200" stroke-width="12"/><path d="M360 238Q348 272 346 284 360 294 376 284" stroke-width="5"/><g stroke-width="7"><circle cx="316" cy="242" r="29" fill="#fff" fill-opacity=".45"/><circle cx="406" cy="242" r="29" fill="#fff" fill-opacity=".45"/><path d="M345 238Q361 230 377 238M287 238 268 232M435 238 454 232"/></g></g>
  <g fill="${K}"><circle cx="318" cy="243" r="8"/><circle cx="404" cy="243" r="8"/></g>`;
const human = nu => jacket + (nu ? neck('#99A19C','#79827C')+skull('#AEB6B0','#929B95') : neck('#C3C9C5','#9DA5A0')+skull('#E3E7E4','#C6CCC8')) + (nu?faceNew:faceOld) + hair;
const cat = `<path d="M92 600C98 500 165 455 288 428H432C555 455 622 500 628 600Z" fill="#fff"/>
  <g fill="#333B37"><path d="M128 510Q360 440 592 510L606 540Q360 470 112 540ZM98 572Q360 505 622 572L628 600H92Z"/></g>
  <path d="M286 420Q360 480 434 420L440 452Q360 512 280 452Z" fill="#6C766F"/>
  <path d="M240 210 226 66 324 126ZM480 210 494 66 396 126Z" fill="#333B37"/><path d="M254 170 246 100 294 130ZM466 170 474 100 426 130Z" fill="#A9B2AC"/>
  <path d="M360 108C462 108 510 176 510 262S446 412 360 412 210 348 210 262 258 108 360 108Z" fill="#F1F3F1"/>
  <path d="M360 108C462 108 510 176 510 262 510 300 498 332 478 356 440 330 400 300 392 236 388 190 384 140 360 108Z" fill="#333B37"/>
  <g fill="#fff"><ellipse cx="300" cy="246" rx="34" ry="38"/><ellipse cx="424" cy="246" rx="34" ry="38"/></g>
  <g fill="${K}"><ellipse cx="304" cy="248" rx="18" ry="28"/><ellipse cx="420" cy="248" rx="18" ry="28"/></g><g fill="#fff"><circle cx="297" cy="236" r="7"/><circle cx="413" cy="236" r="7"/></g>
  <ellipse cx="360" cy="338" rx="66" ry="46" fill="#fff"/><path d="M340 304H380L360 326Z" fill="${K}"/>
  <g fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"><path d="M360 326V342M360 342Q340 366 318 350M360 342Q380 366 402 350"/></g>
  <g stroke="#6C766F" stroke-width="5" stroke-linecap="round"><path d="M288 332 176 314M288 350 180 366M432 332 544 314M432 350 540 366"/></g>`;
const mic = nu => `<path d="M560 600 500 446" stroke="${K}" stroke-width="14"/><g transform="rotate(-22 484 408)"><rect x="456" y="356" width="56" height="96" rx="28" fill="#79827C"/><path d="M456 392h56M456 410h56M456 428h56" stroke="${K}" stroke-width="4"/><rect x="452" y="440" width="64" height="22" rx="6" fill="${K}"/></g>` +
  (nu ? `<g>${[60,120,190,130,230,150,90,170,70].map((h,i)=>`<rect x="${392+i*34}" y="${250-h/2}" width="20" height="${h}" rx="10" fill="#fff" stroke="${K}" stroke-width="5"/>`).join('')}</g>`
      : `<g>${[24,40,56,34,64,44,28].map((h,i)=>`<rect x="${62+i*26}" y="${250-h/2}" width="11" height="${h}" rx="5" fill="${K}"/>`).join('')}</g>`);
const corners = `<path d="M28 88V28H88M632 28H692V88M692 512V572H632M88 572H28V512" fill="none" stroke="#fff" stroke-width="7" class="corn"/>`;
const MODES = {
  face:{ t:'Лицо',  cap:'Новое лицо легло в то же видео. Причёска, одежда и движения остались прежними.', a:studio+human(0), b:studio+human(1) },
  hero:{ t:'Герой', cap:'Герой другой, а поза, движение и фон прежние.', a:studio+human(0), b:studio+cat },
  voice:{ t:'Голос', cap:'Картинка та же, говорит уже другой голос.', a:studio+human(0)+mic(0), b:studio+human(0)+mic(1) },
  film:{ t:'Сцена', cap:'Место, свет и кадр придуманы по вашей идее.', a:studio+human(0), b:hills+human(0) }
};
let uid = 0;
const picture = (m, at) => { const id='w'+(uid++); return `<svg viewBox="0 0 720 600" role="img" aria-label="Рисунок: слева исходный кадр, справа результат замены"><defs><clipPath id="${id}"><rect x="${at*7.2}" width="720" height="600"/></clipPath></defs>${MODES[m].a}<g clip-path="url(#${id})">${MODES[m].b}</g>${corners}<g class="cut" transform="translate(${at*7.2} 0)"><path d="M0 0V600" stroke="#fff" stroke-width="6"/><circle cy="300" r="34" fill="#fff"/><path d="M-8 288-20 300-8 312M8 288 20 300 8 312" fill="none" stroke="${K}" stroke-width="5"/></g></svg>`; };

const calm = matchMedia('(prefers-reduced-motion: reduce)');
let mode = 'face', turn = 0;
const wipe = $('wipe');
const slide = at => { const x = at*7.2, s = $('pic').firstElementChild; s.querySelector('clipPath rect').setAttribute('x', x); s.querySelector('.cut').setAttribute('transform', `translate(${x} 0)`); };
/* граница сама проходит по кадру: справа налево, до места, где её оставили */
const sweep = to => {
  const id = ++turn, t0 = performance.now(), ms = 1300;
  if (calm.matches) return slide(to);
  const step = () => { if (id !== turn) return; const t = Math.min(1, (performance.now()-t0)/ms); slide(100 + (to-100)*(1-Math.pow(1-t, 3))); if (t < 1) requestAnimationFrame(step); };
  step(); setTimeout(() => { if (id === turn) slide(to); }, ms+150);
};
const show = m => {
  mode = m; if (wipe.value > 85) wipe.value = 50;
  $('pic').innerHTML = picture(m, wipe.value); $('cap').textContent = MODES[m].cap;
  for (const b of $('modes').children) b.setAttribute('aria-pressed', b.dataset.m === m);
  sweep(+wipe.value);
};
$('modes').innerHTML = Object.entries(MODES).map(([k,v])=>`<button type="button" data-m="${k}">${v.t}</button>`).join('');
$('modes').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.m); });
wipe.addEventListener('input', () => { turn++; slide(+wipe.value); });
show('face');

/* ---------- услуги, шаги, цены ---------- */
$('joblist').innerHTML = JOBS.map(j=>`<li><h3>${j.name}</h3><div><b>Вы получите</b>${j.get}</div><div><b>От вас нужно</b>${j.give}</div><button class="btn alt" type="button" data-add="${j.id}" aria-pressed="false">Добавить</button></li>`).join('');
const rub = n => n.toLocaleString('ru-RU') + '\u00a0₽';
const HD = ['face', 'hero', 'film'];   // услуги, где Full HD стоит дороже
$('prices').innerHTML = JOBS.map(j=>`<tr><th scope="row">${j.name}${HD.includes(j.id) ? '<b class="x2" hidden></b>' : ''}<span>${j.cost}</span></th>${SITE.prices[j.id].map(n=>`<td><i>от</i> <b data-n="${HD.includes(j.id) ? n : ''}">${rub(n)}</b></td>`).join('')}</tr>`).join('');

const cut = n => Math.round(n * (100 - SITE.promo) / 100);

const paper = inner => `<svg viewBox="0 0 720 600" aria-hidden="true"><rect width="720" height="600" fill="#fff"/>${inner}</svg>`;
const frame = inner => `<svg viewBox="0 0 720 600" aria-hidden="true">${inner}</svg>`;
const STEPS = [
  ['Заявка','Отмечаете, что нужно, и отправляете сообщение с файлом или идеей.', paper(`<path d="M110 130H610V400H330L230 490V400H110Z" fill="${K}"/><path d="M170 210H550M170 265H550M170 320H400" stroke="#fff" stroke-width="22"/>`)],
  ['Пробный кадр','Делаем один кадр из вашего ролика. По нему видно, как выйдет остальное.', frame(MODES.face.a+`<g><clipPath id="st"><rect x="360" width="360" height="600"/></clipPath><g clip-path="url(#st)">${MODES.face.b}</g></g><path d="M360 0V600" stroke="#fff" stroke-width="8"/>`)],
  ['Цена и срок','Присылаем вместе с кадром. Не подошло, расходимся без оплаты.', paper(`<path d="M190 70H470L540 140V530H190Z" fill="#EEF1EE" stroke="${K}" stroke-width="12"/><path d="M250 190H480M250 250H480M250 310H390" stroke="#A9B2AC" stroke-width="20"/><path d="M270 420 330 475 460 365" fill="none" stroke="${G}" stroke-width="34"/>`)],
  ['Работа','Делаем ролик целиком и просматриваем его до отправки.', frame(MODES.face.b+`<rect y="490" width="720" height="110" fill="${K}"/><rect x="50" y="530" width="620" height="28" fill="#475049"/><rect x="50" y="530" width="390" height="28" fill="#fff"/><rect x="430" y="508" width="18" height="72" fill="#fff"/>`)],
  ['Правки и файл','Говорите, что поправить. Потом забираете готовое видео.', frame(MODES.face.b+`<circle cx="360" cy="300" r="112" fill="${K}"/><path d="M325 238V362L430 300Z" fill="#fff"/>`)]
];
$('film').innerHTML = STEPS.map(([t,d,s])=>`<li>${s}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('');

$('legal').textContent = SITE.legal;
const link = (href, t) => { const a = document.createElement('a'); a.href = href; a.textContent = t; a.style.display = 'block'; a.style.padding = '8px 0'; $('contacts').append(a); };
if (SITE.telegram) link('https://t.me/' + SITE.telegram, 'Telegram');
if (SITE.bot) { $('try').href = 'https://t.me/' + SITE.bot + '?start=site'; $('try').hidden = $('trynote').hidden = $('tryfaq').hidden = false; $('heroask').classList.add('alt'); }
if (SITE.phone) link('tel:' + SITE.phone.replace(/[^+\d]/g, ''), SITE.phone);
if (SITE.email) link('mailto:' + SITE.email, SITE.email);
if (SITE.pay) { $('paylink').href = SITE.pay; $('paylink').hidden = false; }

/* ---------- программа ---------- */
const card = (x, nu, on) => `<g transform="translate(${x} 486)"><rect width="150" height="98" rx="8" fill="${on ? G : '#333B37'}"/><g transform="translate(34 6)"><svg width="82" height="88" viewBox="190 60 340 360">${skull(...(nu ? ['#AEB6B0','#929B95'] : ['#E3E7E4','#C6CCC8']))}${nu ? faceNew : faceOld}${hair}</svg></g></g>`;
$('toolpic').innerHTML = `<svg viewBox="0 0 720 600" role="img" aria-label="Рисунок: в окне программы выбрано лицо человека, снизу фотографии для замены"><rect width="720" height="600" fill="#1D2420"/><svg y="0" width="720" height="462" viewBox="0 30 720 462" preserveAspectRatio="xMidYMid slice">${studio}${human(1)}<path d="M238 130V92H276M444 92H482V130M482 376V414H444M276 414H238V376" fill="none" stroke="#fff" stroke-width="8"/></svg>${card(24, 0, 0)}${card(190, 1, 1)}<g transform="translate(356 486)"><rect x="2" y="2" width="146" height="94" rx="8" fill="none" stroke="#6C766F" stroke-width="4"/><path d="M75 30V68M56 49H94" stroke="#fff" stroke-width="6"/></g><circle cx="640" cy="535" r="36" fill="none" stroke="#fff" stroke-width="6"/><circle cx="640" cy="535" r="22" fill="#fff"/></svg>`;
$('toolprice').textContent = rub(SITE.setup);

/* ---------- заявка ---------- */
$('picks').innerHTML = ALL.map(j=>`<label><input type="checkbox" id="p-${j.id}">${j.name}</label>`).join('');
const chosen = () => ALL.filter(j => $('p-'+j.id).checked);
const videos = () => chosen().filter(j => j !== TOOL && j !== GREET);
const setup = () => $('p-setup').checked;
const party = () => chosen().includes(GREET);
const flat = () => (setup() ? SITE.setup : 0) + (party() ? SITE.greet : 0);   // услуги с твёрдой ценой
/* сумма по выбранным услугам и длине; 0, если ролик длиннее минуты и считать надо отдельно */
/* ---------- поздравления: готовые сцены, куда встают имя и фото ----------
   Новый шаблон: добавьте строку сюда и рисунок в SCENES.
   video: файл с примером, например 'video/moroz.mp4'. Пусто: виден только рисунок. */
const GREETS = [
  { id:'moroz', day:'Новый год',     who:'Дед Мороз', video:'', hi:n=>['Здравствуй, ',n,'! Это Дедушка Мороз. Твоя фотография стоит у меня на самом видном месте.'], wish:'Пусть в новом году сбудется то, о чём ты мечтаешь!' },
  { id:'santa', day:'Рождество',     who:'Санта',     video:'', hi:n=>['Хо-хо-хо, ',n,'! Я узнал тебя по фотографии. С Рождеством!'], wish:'Пусть дома будет тепло, а под ёлкой ждёт сюрприз!' },
  { id:'sova',  day:'Ханука',        who:'Сова',      video:'', hi:n=>['Счастливой Хануки, ',n,'! Я зажгла свечи и поставила рядом твою фотографию.'], wish:'Пусть света в доме с каждым вечером становится больше!' },
  { id:'ptica', day:'День рождения', who:'Птичка',    video:'', hi:n=>['С днём рождения, ',n,'! Я прилетела, чтобы поздравить тебя первой.'], wish:'Пусть этот год будет лёгким и весёлым!' }
];
const flakes = [[60,70],[150,190],[250,50],[420,90],[520,40],[610,150],[680,60],[40,300],[690,250],[330,130],[560,210],[110,400]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${4+i%3*2}"/>`).join('');
const fir = (x,y,s,c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0-200 50-120H24L74-50H40L96 30H-96L-40-50H-74L-24-120H-50Z" fill="${c}"/>`;
const beard = (a,b) => `<path d="M262 262C240 340 262 440 360 500 458 440 480 340 458 262 440 300 410 306 360 306S280 300 262 262Z" fill="${a}"/><path d="M458 262C480 340 458 440 360 500 400 430 430 350 430 296Z" fill="${b}"/><path d="M360 292C330 286 296 296 280 326 312 336 344 330 360 312 376 330 408 336 440 326 424 296 390 286 360 292Z" fill="#fff"/><path d="M336 338Q360 356 384 338" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`;
const eyes = `<g fill="${K}"><circle cx="322" cy="238" r="9"/><circle cx="398" cy="238" r="9"/></g><path d="M298 210Q320 196 342 210M378 210Q400 196 422 210" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M344 270C344 254 352 246 360 246S378 254 378 270 370 286 360 286 344 282 344 270Z" fill="#A9B2AC"/>`;
const flame = (x,y) => `<path d="M${x} ${y-30}C${x+14} ${y-12} ${x+10} ${y} ${x} ${y}S${x-14} ${y-12} ${x} ${y-30}Z" fill="#fff"/>`;
const cups = [0,1,2,3,5,6,7,8].map(i => 26 + i*25);
const menorah = `<g fill="none" stroke="#1D2420" stroke-width="9"><path d="M26 470A100 86 0 0 0 226 470M51 470A75 62 0 0 0 201 470M76 470A50 40 0 0 0 176 470M101 470A25 20 0 0 0 151 470M126 446V580M84 582H168" stroke-linecap="round"/></g><g stroke="#DDE2DE" stroke-width="9">${cups.map(x=>`<path d="M${x} 468V436"/>`).join('')}<path d="M126 448V414"/></g>${cups.map(x=>flame(x,432)).join('')}${flame(126,410)}`;
/* рука по обе стороны рамки: [левая x,y, правая x,y] */
const mitt = (x,y,c,f) => `<g transform="translate(${x} ${y})"><rect x="-34" y="-30" width="68" height="60" rx="28" fill="${c}"/><path d="M-20-6H20M-20 12H20" stroke="${f}" stroke-width="4" stroke-linecap="round"/></g>`;
const SCENES = {
  moroz:{ back:`<rect width="720" height="600" fill="#333B37"/><circle cx="600" cy="110" r="54" fill="#DDE2DE"/>${fir(80,400,1.25,'#1D2420')}${fir(640,410,1.4,'#1D2420')}${fir(190,390,.8,'#475049')}<path d="M0 430Q200 370 400 420T720 400V600H0Z" fill="#DDE2DE"/><g fill="#fff">${flakes}</g>
    <g transform="translate(-130 20)"><path d="M110 600C116 480 190 430 290 410H430C540 430 612 490 620 600Z" fill="#79827C"/><path d="M430 410C540 430 612 490 620 600H480C486 520 470 460 430 410Z" fill="#6C766F"/><path d="M330 440H392V600H330Z" fill="#fff"/>
    ${skull('#E3E7E4','#C6CCC8')}${eyes}${beard('#fff','#DDE2DE')}<path d="M256 170C262 60 316 30 360 30S458 60 464 170Z" fill="#79827C"/><path d="M400 38C440 56 460 100 464 170H420C424 120 418 70 400 38Z" fill="#6C766F"/><path d="M300 100 316 84 332 100 316 116ZM346 78 362 62 378 78 362 94ZM392 100 408 84 424 100 408 116Z" fill="#fff"/><rect x="236" y="146" width="248" height="52" rx="26" fill="#fff"/></g>`, hand:['#fff','#A9B2AC'] },
  santa:{ back:`<rect width="720" height="600" fill="#A9B2AC"/><path d="M0 60H720M0 120H720M0 180H720M0 240H720M0 300H720M0 360H720M0 420H720M90 0V60M270 0V60M450 0V60M630 0V60M180 60V120M360 60V120M540 60V120M90 120V180M270 120V180M450 120V180M630 120V180M180 180V240M540 180V240M90 240V300M630 240V300M180 300V360M540 300V360" stroke="#929B95" stroke-width="5"/><rect x="430" y="96" width="290" height="26" fill="#475049"/><g fill="#fff"><path d="M480 122H530V190Q556 196 556 214 552 230 524 228 480 226 480 196Z"/><path d="M620 122H670V190Q696 196 696 214 692 230 664 228 620 226 620 196Z"/></g><g fill="#6C766F"><rect x="474" y="118" width="62" height="24" rx="6"/><rect x="614" y="118" width="62" height="24" rx="6"/></g><rect y="480" width="720" height="120" fill="#6C766F"/>
    <g transform="translate(-130 20)"><path d="M100 600C104 480 180 430 290 410H430C545 430 620 490 626 600Z" fill="#333B37"/><path d="M430 410C545 430 620 490 626 600H480C486 520 470 460 430 410Z" fill="#1D2420"/><rect x="100" y="548" width="526" height="34" fill="${K}"/><rect x="326" y="540" width="70" height="50" rx="8" fill="none" stroke="#fff" stroke-width="9"/>
    ${skull('#E3E7E4','#C6CCC8')}${eyes}<g fill="none" stroke="${K}" stroke-width="6"><circle cx="322" cy="242" r="25"/><circle cx="398" cy="242" r="25"/><path d="M347 240Q360 234 373 240"/></g>${beard('#F4F6F4','#DDE2DE')}<path d="M258 170C262 70 320 36 380 44 460 54 520 110 536 206 500 160 470 150 462 170Z" fill="#333B37"/><circle cx="534" cy="216" r="26" fill="#fff"/><rect x="236" y="146" width="248" height="50" rx="25" fill="#fff"/></g>`, hand:['#1D2420','#6C766F'] },
  sova:{ back:`<rect width="720" height="600" fill="#6C766F"/><rect x="400" y="30" width="290" height="330" fill="#1D2420"/><g fill="#fff"><circle cx="450" cy="80" r="4"/><circle cx="520" cy="60" r="5"/><circle cx="640" cy="90" r="5"/><circle cx="600" cy="140" r="3"/></g><path d="M545 30V360M400 195H690" stroke="#DDE2DE" stroke-width="12"/><rect x="394" y="24" width="302" height="342" fill="none" stroke="#DDE2DE" stroke-width="14"/><rect y="490" width="720" height="110" fill="#333B37"/>
    <path d="M150 540C70 430 80 170 130 110L180 150Q230 132 280 150L330 110C380 170 390 430 310 540Z" fill="#A9B2AC"/><path d="M280 150 330 110C380 170 390 430 310 540H230C320 460 330 260 280 150Z" fill="#929B95"/><ellipse cx="230" cy="420" rx="84" ry="112" fill="#E3E7E4"/><path d="M178 380 196 398 214 380M212 380 230 398 248 380M246 380 264 398 282 380M194 424 212 442 230 424M228 424 246 442 264 424M212 468 230 486 248 468" fill="none" stroke="#79827C" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="182" cy="226" r="54" fill="#fff"/><circle cx="278" cy="226" r="54" fill="#fff"/><circle cx="188" cy="228" r="25" fill="${K}"/><circle cx="272" cy="228" r="25" fill="${K}"/><circle cx="180" cy="218" r="8" fill="#fff"/><circle cx="264" cy="218" r="8" fill="#fff"/><path d="M214 262H246L230 296Z" fill="#333B37"/>
    ${menorah}`, hand:['#929B95','#6C766F'] },
  ptica:{ back:`<rect width="720" height="600" fill="#DDE2DE"/><path d="M0 40Q180 130 360 60T720 50" fill="none" stroke="${K}" stroke-width="5"/><g fill="#6C766F"><path d="M50 60 104 78 66 122ZM240 90 294 78 276 130ZM430 44 484 40 462 92ZM620 48 674 48 648 98Z"/></g><g fill="#fff"><path d="M145 90 199 92 172 140ZM335 68 389 54 372 108ZM525 40 579 42 552 92Z"/></g><rect y="500" width="720" height="100" fill="#A9B2AC"/>
    <path d="M60 420 6 380 20 440 0 470 74 474Z" fill="#333B37"/><path d="M50 370C50 240 130 180 220 180S390 250 390 370 320 540 220 540 50 490 50 370Z" fill="#475049"/><path d="M130 420C130 330 190 290 250 290S360 340 360 410 310 530 240 530 130 500 130 420Z" fill="#F4F6F4"/><path d="M180 540V580M260 540V580M164 582H200M244 582H280" stroke="${K}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="186" cy="268" r="28" fill="#fff"/><circle cx="286" cy="268" r="28" fill="#fff"/><circle cx="192" cy="270" r="14" fill="${K}"/><circle cx="280" cy="270" r="14" fill="${K}"/><path d="M210 296H264L237 336Z" fill="#79827C"/><path d="M210 296H264L237 310Z" fill="#A9B2AC"/><path d="M160 192 216 50 276 186Q216 210 160 192Z" fill="#fff"/><path d="M179 145 247 120M168 176 262 154" stroke="#6C766F" stroke-width="12"/><circle cx="216" cy="50" r="16" fill="#6C766F"/>`, hand:['#333B37','#6C766F'] }
};
let greet = GREETS[0], shot = '', scene = '';
const drawGreet = () => {
  const s = SCENES[greet.id], hole = shot ? `<image href="${shot}" x="432" y="236" width="216" height="270" preserveAspectRatio="xMidYMid slice"/>`
    : `<rect x="432" y="236" width="216" height="270" fill="${G}"/><g stroke="${GD}" stroke-width="5"><path d="M455 266h18M464 257v18M607 266h18M616 257v18M455 476h18M464 467v18M607 476h18M616 467v18"/></g><g fill="${GD}"><circle cx="540" cy="346" r="42"/><path d="M466 470C468 416 500 400 540 400S612 416 614 470Z"/></g>`;
  $('gpic').innerHTML = `<svg viewBox="0 0 720 600" role="img" aria-label="Рисунок: ${greet.who} держит рамку${shot ? ' с вашим фото' : ', зелёным отмечено место для фото'}">${s.back}<rect x="410" y="214" width="260" height="314" rx="8" fill="#fff" stroke="${K}" stroke-width="7"/>${hole}<rect x="432" y="236" width="216" height="270" fill="none" stroke="${K}" stroke-width="4"/>${mitt(412,440,...s.hand)}${mitt(668,440,...s.hand)}</svg>`;
  if (scene && scene !== greet.id && !calm.matches) $('gpic').firstElementChild.animate([{ clipPath:'inset(0 100% 0 0)' }, { clipPath:'inset(0 0 0 0)' }], { duration:520, easing:'cubic-bezier(.6,0,.2,1)' });
  scene = greet.id;
};
const showGreet = () => {
  const name = $('gname').value.trim(), m = document.createElement('mark'), [a,,b] = greet.hi('');
  m.textContent = name || 'Миша';
  $('gsay').replaceChildren(a, m, b + ' ' + ($('gwish').value.trim() || greet.wish));
  $('gvideo').hidden = !greet.video; $('gsoon').hidden = !!greet.video;
  if (greet.video) { if ($('gvideo').getAttribute('src') !== greet.video) $('gvideo').src = greet.video; } else if ($('gvideo').hasAttribute('src')) { $('gvideo').pause(); $('gvideo').removeAttribute('src'); $('gvideo').load(); }
};
if (SITE.greet > 0) {
  $('gpicks').innerHTML = GREETS.map((g,i)=>`<label><input type="radio" name="greet" value="${g.id}"${i ? '' : ' checked'}><span>${g.day}<small>${g.who}</small></span></label>`).join('');
  $('gprice').textContent = rub(SITE.greet);
  $('gnote').textContent = 'Поздравление по готовому шаблону, до 15 секунд: ' + rub(SITE.greet) + '.'; $('gnote').hidden = false;
  $('gteaser').lastElementChild.textContent = 'Поздравления с именем и фото за ' + rub(SITE.greet);
  $('greetform').addEventListener('submit', e => e.preventDefault());
  $('gpicks').addEventListener('change', e => { greet = GREETS.find(g => g.id === e.target.value); drawGreet(); showGreet(); update(); });
  for (const id of ['gname','gwish']) $(id).addEventListener('input', () => { showGreet(); update(); });
  /* фото уменьшается и показывается прямо в браузере, никуда не отправляется */
  $('gphoto').addEventListener('change', async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    try {
      const im = await createImageBitmap(f), c = document.createElement('canvas'), k = Math.max(432/im.width, 540/im.height); c.width = 432; c.height = 540;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 432, 540); x.drawImage(im, (432 - im.width*k)/2, (540 - im.height*k)*.3, im.width*k, im.height*k); im.close();
      shot = c.toDataURL('image/jpeg', .88); $('gerr').textContent = 'Фото в рамке. Оно осталось на вашем устройстве.'; $('gclear').hidden = false;
    } catch { $('gerr').textContent = 'Этот файл не открылся. Подойдёт фото в JPG или PNG.'; }
    drawGreet(); update();
  });
  $('gclear').addEventListener('click', () => { shot = ''; $('gclear').hidden = true; $('gerr').textContent = 'Фото убрано.'; drawGreet(); update(); $('gphoto').focus(); });
  drawGreet(); showGreet();
} else for (const x of document.querySelectorAll('#greet, #gteaser, nav a[href="#greet"]')) x.remove();

let full = false;   // выбран Full HD, один выбор на таблицу и заявку
const canHd = () => SITE.fullhd > 0 && videos().some(j => HD.includes(j.id));
const fhd = () => canHd() && full;
const sum = () => { const v = videos(), i = $('len').selectedIndex; return v.length && i === 4 ? 0 : v.reduce((a,j) => a + SITE.prices[j.id][Math.max(0, i-1)] * (fhd() && HD.includes(j.id) ? SITE.fullhd : 1), flat()); };
const asked = () => SITE.promo > 0 && $('first').checked;
const first = () => asked() && sum() >= SITE.promoFrom;
const from = () => videos().length ? 'от\u00a0' : '';
const text = () => {
  const c = chosen(), only = setup() && c.length === 1, L = [only ? 'Здравствуйте! Хочу установить программу для замены лиц.' : 'Здравствуйте! Хочу заказать видео.'];
  if (!only) L.push('Что сделать: ' + (c.length ? c.map(j=>j.name.toLowerCase()).join(', ') : 'помогите выбрать') + '.');
  if (party()) {
    const name = $('gname').value.trim(), wish = $('gwish').value.trim();
    L.push('Поздравление: ' + greet.day + ', ' + greet.who + (name ? '. Имя: ' + name : '') + '. Фото приложу к сообщению.');
    if (wish) L.push('Пожелание: ' + wish);
  }
  const idea = $('idea').value.trim(), due = $('due').value.trim();
  if (idea) L.push((only ? 'Компьютер: ' : 'О ролике: ') + idea);
  if (videos().length && $('len').value) L.push('Длина: ' + $('len').value + '.');
  if (canHd()) L.push('Качество: ' + (fhd() ? 'Full HD' : 'HD') + '.');
  if ((!videos().length || $('len').value) && sum()) L.push('Цена на сайте: ' + from() + rub(sum()) + (first() ? ', со скидкой ' + from() + rub(cut(sum())) : '') + '.');
  if (asked()) L.push('Это мой первый заказ' + (first() ? ', скидка ' + SITE.promo + '%.' : sum() ? '.' : ', скидка ' + SITE.promo + '% при сумме от\u00a0' + rub(SITE.promoFrom) + '.'));
  if (due) L.push('Когда нужно: ' + due);
  if (c.some(j=>j.person) && $('ok').checked) L.push('Человек, чьё лицо или голос используем, согласен. Ему есть 18 лет.');
  if (party() && $('okgreet').checked) L.push('Фото для поздравления можно использовать: на нём я, человек согласен или это мой ребёнок.');
  if (setup() && $('oktool').checked) L.push('Буду менять лица только взрослым и с их согласия, никого не обманывая. Ролики на продажу в программе делать не буду.');
  return L.join('\n');
};
/* числа в строке плавно пересчитываются от старых к новым */
const roll = (el, to) => {
  cancelAnimationFrame(el.raf);
  const re = /\d[\d\u00a0\u202f]*(?=\u00a0₽)/g, num = s => (s.match(re) || []).map(x => +x.replace(/\D/g, '')), a = num(el.textContent), b = num(to);
  if (calm.matches || a.length !== b.length || !b.length) { el.textContent = to; return; }
  let t0;
  const step = t => {
    t0 ??= t; const k = Math.min(1, (t - t0) / 520), e = 1 - (1 - k) ** 3; let i = 0;
    el.textContent = k === 1 ? to : to.replace(re, () => { const n = i++; return (Math.round((a[n] + (b[n] - a[n]) * e) / 10) * 10).toLocaleString('ru-RU'); });
    if (k < 1) el.raf = requestAnimationFrame(step);
  };
  el.raf = requestAnimationFrame(step);
};
let estWas = '';
const needOk = () => chosen().some(j=>j.person) && !$('ok').checked, needTool = () => setup() && !$('oktool').checked, needPhoto = () => party() && !$('okgreet').checked;
const update = soft => {
  const only = setup() && chosen().length === 1;
  $('okgreetbox').hidden = !party();
  $('okbox').hidden = !chosen().some(j=>j.person); $('oktoolbox').hidden = !setup(); $('lenbox').hidden = flat() > 0 && !videos().length; $('fhdbox').hidden = !canHd();
  $('idealab').textContent = only ? 'Какой у вас компьютер' : 'Расскажите о ролике';
  $('idea').placeholder = only ? 'Например: ноутбук с Windows 11, видеокарта RTX 4060' : 'Например: видео с дня рождения, нужно поменять лицо ведущего на лицо именинника';
  $('msg').textContent = text(); $('say').textContent = '';
  const c = chosen().length, i = $('len').selectedIndex, up = t => t[0].toUpperCase() + t.slice(1);
  const est = !c ? '' : !sum() ? 'Ролик длиннее минуты посчитаем отдельно' + (setup() ? '. Установка программы ' + rub(SITE.setup) : '') + (party() ? '. Поздравление ' + rub(SITE.greet) : '')
    : up(from() + rub(first() ? cut(sum()) : sum())) + (fhd() ? ' в Full\u00a0HD' : '') + (i || !videos().length ? '' : ' за ролик до 15 секунд')
      + (first() ? '. Без скидки ' + from() + rub(sum()) : asked() ? '. Скидка начинается с заказа на\u00a0' + rub(SITE.promoFrom) : '');
  if (soft === true) roll($('est'), est); else if (est !== estWas) { cancelAnimationFrame($('est').raf); $('est').textContent = est; }
  if (soft !== true && est !== estWas && !calm.matches) $('est').animate([{ clipPath:'inset(0 100% 0 0)' }, { clipPath:'inset(0 0 0 0)' }], { duration:380, easing:'cubic-bezier(.6,0,.2,1)' });
  estWas = est;
  $('barsum').textContent = !c ? 'Пробный кадр до оплаты' : 'Выбрано: ' + c + (sum() ? ', ' + from() + rub(first() ? cut(sum()) : sum()) : '');
  if (SITE.email) $('mail').href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent(only ? 'Установка программы' : 'Заявка на видео') + '&body=' + encodeURIComponent(text().replace(/\n/g, '\r\n'));
  if (SITE.telegram) $('tg').href = 'https://t.me/' + SITE.telegram + '?text=' + encodeURIComponent(text());
  for (const b of document.querySelectorAll('[data-add]')) { const on = $('p-'+b.dataset.add).checked; b.textContent = on ? 'В заявке' : b.dataset.t || 'Добавить'; b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', ALL.find(j=>j.id===b.dataset.add).name + (on ? ': в заявке, убрать' : ': добавить в заявку')); }
};
const stop = e => { const a = needOk(), p = needPhoto(); if (!a && !p && !needTool()) return false; e.preventDefault(); $('say').textContent = a ? 'Отметьте согласие человека, чьё лицо или голос используем.' : p ? 'Отметьте, что фото для поздравления можно использовать.' : 'Отметьте, что согласны с правилами программы.'; $(a ? 'ok' : p ? 'okgreet' : 'oktool').focus(); return true; };
$('form').addEventListener('input', e => { if (!e.target.closest('[data-q]')) update(); });
$('form').addEventListener('submit', e => e.preventDefault());
document.querySelector('main').addEventListener('click', e => { const b = e.target.closest('[data-add]'); if (!b) return; const p = $('p-'+b.dataset.add); p.checked = !p.checked; update(); });
$('tg').addEventListener('click', stop); $('mail').addEventListener('click', stop);
$('copy').addEventListener('click', async e => {
  if (stop(e)) return;
  try { await navigator.clipboard.writeText(text()); $('say').textContent = 'Скопировано. Вставьте в сообщение и приложите файл.'; }
  catch { const r = document.createRange(); r.selectNodeContents($('msg')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); $('say').textContent = 'Текст выделен. Скопируйте его и вставьте в сообщение.'; }
});
if (SITE.email) { $('mail').hidden = false; $('copy').classList.add('alt'); }
if (SITE.telegram) { $('tg').hidden = false; $('copy').classList.add('alt'); } else if (SITE.email) $('mail').classList.remove('alt');
if (SITE.fullhd > 0) {
  const x = '×' + String(SITE.fullhd).replace('.', ','), say = SITE.fullhd === 2 ? 'вдвое больше' : 'больше в ' + String(SITE.fullhd).replace('.', ',') + ' раза';
  for (const m of document.querySelectorAll('[data-q] small')) { m.textContent = x; m.setAttribute('aria-label', 'цена ' + say); }
  for (const m of document.querySelectorAll('.x2')) m.textContent = x;
  $('fhdnote').textContent = 'HD хватает для телефона и соцсетей. Full HD чётче на большом экране, с ним цена ' + say + '.';
  $('fhdnote').hidden = $('fhdtable').hidden = false;
  document.addEventListener('change', e => {
    if (!e.target.closest('[data-q]')) return;
    full = !!e.target.value;
    for (const r of document.querySelectorAll('[data-q] input')) r.checked = !!r.value === full;
    for (const m of document.querySelectorAll('.x2')) { m.hidden = !full; if (full && !calm.matches) m.animate([{ opacity:0, transform:'scale(.7)' }, { opacity:1, transform:'none' }], { duration:260, easing:'ease-out' }); }
    for (const n of document.querySelectorAll('#prices [data-n]')) if (n.dataset.n) roll(n, rub(n.dataset.n * (full ? SITE.fullhd : 1)));
    update(true);
  });
}
update();

/* ---------- скидка на первый заказ ---------- */
if (SITE.promo > 0) {
  const box = $('promo'), n = SITE.prices.face[0], seen = () => { try { return sessionStorage.promo; } catch { return ''; } };
  $('p-was').innerHTML = rub(n).replace('₽', '<i>₽</i>'); $('p-now').innerHTML = rub(cut(n)).replace('₽', '<i>₽</i>');
  $('promo-t').textContent = 'Первый заказ дешевле на\u00a0' + SITE.promo + '%';
  $('deal').textContent = 'На первый заказ скидка ' + SITE.promo + '%, если он от\u00a0' + rub(SITE.promoFrom) + '. В таблице цены без неё.'; $('deal').hidden = false;
  $('firstbox').lastElementChild.textContent = 'Это мой первый заказ. Скидка ' + SITE.promo + '% действует от\u00a0' + rub(SITE.promoFrom) + '.'; $('firstbox').hidden = false;
  $('promo-from').textContent = rub(SITE.promoFrom);
  $('p-later').addEventListener('click', () => box.close());
  box.addEventListener('click', e => { if (e.target === box) box.close(); });
  $('p-take').addEventListener('click', () => { box.close(); $('first').checked = true; update(); $('first').focus({ preventScroll:true }); $('ask').scrollIntoView(); });
  /* один раз за визит и не поверх начатой заявки */
  if (!seen()) setTimeout(() => { if ($('form').contains(document.activeElement)) return; box.showModal(); try { sessionStorage.promo = 1; } catch {} }, 1800);
}

/* ---------- видео: играют, пока видны ---------- */
for (const box of document.querySelectorAll('.scr')) {
  const vs = [...box.querySelectorAll('video')], b = document.createElement('button'), run = document.createElement('span');
  let want = !calm.matches, seen = false;
  b.type = 'button'; b.className = 'pl'; run.className = 'run'; box.append(run, b);
  const label = () => { const on = !vs[0].paused; b.innerHTML = `<svg viewBox="0 0 46 46" aria-hidden="true"><path d="${on ? 'M16 14h5v18h-5zM25 14h5v18h-5z' : 'M18 13v20l16-10z'}"/></svg>`; b.setAttribute('aria-label', (on ? 'Остановить ' : 'Смотреть ') + box.dataset.name); };
  const sync = () => { for (const v of vs) { if (want && seen) v.play().catch(() => {}); else v.pause(); } };
  vs[0].addEventListener('play', label); vs[0].addEventListener('pause', label);
  vs[0].addEventListener('timeupdate', () => { run.style.transform = `scaleX(${vs[0].currentTime / (vs[0].duration || 1)})`; });
  b.addEventListener('click', () => { want = vs[0].paused; seen = true; sync(); });
  new IntersectionObserver(e => { seen = e[e.length-1].isIntersecting; sync(); }, { threshold: .35 }).observe(box);
  label();
}
$('duo').addEventListener('input', e => e.target.parentElement.style.setProperty('--x', e.target.value + '%'));

/* ---------- лента кадров дугой ----------
   Приём из бесплатного шаблона Reelmark (motionsites.ai), кадры наши.
   Восемь карточек лежат в одном видео сеткой 4 на 2. */
{
  const box = $('lenta'), cv = box.querySelector('canvas'), v = box.querySelector('video'), b = box.querySelector('button'), g = cv.getContext('2d');
  const TW = 288, TH = 404, PITCH = 196, SPEED = -42, still = new Image();
  let W = 0, H = 0, u = 1, pos = 0, vel = calm.matches ? 0 : -1500, want = !calm.matches, seen = false, drag = null, last = 0, raf = 0;
  const icon = () => { b.innerHTML = `<svg viewBox="0 0 46 46" aria-hidden="true"><path d="${want ? 'M16 14h5v18h-5zM25 14h5v18h-5z' : 'M18 13v20l16-10z'}"/></svg>`; b.setAttribute('aria-label', want ? 'Остановить ленту' : 'Запустить ленту'); };
  const draw = () => {
    const src = v.readyState > 1 ? v : still.naturalWidth ? still : null, half = W/2, mid = H/2, p = PITCH*u;
    g.clearRect(0, 0, W, H);
    const n = Math.ceil(half/p) + 1, c = Math.round(-pos/PITCH);
    for (let i = c-n; i <= c+n; i++) {
      const t = (i*PITCH + pos)*u, x = half + t*(1 + .083*(t/half)**2), d = (x-half)/half, w = (170 + 48*Math.min(1.7, d*d))*u, l = x - w/2, r = x + w/2;
      if (r < 0 || l > W) continue;
      const tall = e => (280 + 92*Math.min(1.3, Math.abs(e-half)/half)**2.6)*u/2, a = tall(l), z = tall(r), big = Math.max(a, z)*2;
      g.save(); g.beginPath(); g.moveTo(x, mid - (a+z)/2);
      g.arcTo(r, mid-z, r, mid+z, 8); g.arcTo(r, mid+z, l, mid+a, 8); g.arcTo(l, mid+a, l, mid-a, 8); g.arcTo(l, mid-a, r, mid-z, 8);
      g.closePath(); g.clip(); g.fillStyle = K; g.fillRect(l, mid-big/2, w, big);
      if (src) { const j = ((i%8)+8)%8, s = Math.max(w/TW, big/TH), sw = w/s, sh = big/s; g.drawImage(src, (j%4)*TW + (TW-sw)/2, (j>>2)*TH + (TH-sh)/2, sw, sh, l, mid-big/2, w, big); }
      g.restore();
    }
  };
  const size = () => {
    const k = Math.min(2, devicePixelRatio || 1);
    W = box.clientWidth; u = Math.min(1.15, Math.max(.8, W/1440)); H = Math.round(400*u);
    cv.style.height = H + 'px'; cv.width = Math.round(W*k); cv.height = Math.round(H*k); g.setTransform(k, 0, 0, k, 0, 0); draw();
  };
  const go = () => { if (!raf && seen && (want || drag || Math.abs(vel) > 2)) raf = requestAnimationFrame(step); };
  const step = now => {
    raf = 0; const dt = Math.min(.05, Math.max(0, now-last)/1000); last = now;
    if (!drag) { const base = want ? SPEED : 0; vel = base + (vel-base)*Math.pow(.05, dt); pos += vel*dt; }
    draw(); go();
  };
  const sync = () => { if (want && seen) v.play().catch(() => {}); else v.pause(); go(); };
  b.addEventListener('click', () => { want = !want; if (!want) vel = 0; icon(); sync(); });
  cv.addEventListener('pointerdown', e => { if (e.button) return; drag = { x:e.clientX, t:performance.now() }; vel = 0; cv.setPointerCapture(e.pointerId); go(); });
  cv.addEventListener('pointermove', e => { if (!drag) return; const now = performance.now(), dx = (e.clientX-drag.x)/u; pos += dx; vel = .6*vel + .4*dx/Math.max(.008, (now-drag.t)/1000); drag = { x:e.clientX, t:now }; });
  const drop = () => { if (!drag) return; vel = performance.now()-drag.t > 90 || calm.matches ? 0 : Math.max(-2500, Math.min(2500, vel)); drag = null; go(); };
  cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop);
  still.onload = draw; still.src = 'video/lenta.webp';
  new IntersectionObserver(e => { seen = e[e.length-1].isIntersecting; sync(); }).observe(box);
  addEventListener('resize', size); icon(); size();
}

/* ---------- появление заголовков и бегунок на плёнке ---------- */
const rise = [...document.querySelectorAll('h1, main h2, .wp, .scr')], strip = document.querySelector('.strip'), head = $('head');
for (const x of document.querySelectorAll('h1, main h2')) x.classList.add('rv');
const look = () => {
  const H = innerHeight;
  for (const x of rise) if (!x.classList.contains('on') && x.getBoundingClientRect().top < H*.86) x.classList.add('on');
  const r = strip.getBoundingClientRect(), p = calm.matches ? .3 : Math.min(1, Math.max(0, (H*.82 - r.top) / (H*.72)));
  head.style.height = 24 + $('film').querySelector('svg').getBoundingClientRect().height + 'px';
  head.style.transform = `translateX(${p*r.width}px)`;
  const ask = $('ask').getBoundingClientRect();
  $('bar').classList.toggle('on', $('top').getBoundingClientRect().bottom < 0 && ask.top > H*.8);
};
document.documentElement.classList.add('mo');
addEventListener('scroll', look, { passive:true }); addEventListener('resize', look); addEventListener('load', look);
addEventListener('beforeprint', () => rise.forEach(x => x.classList.add('on')));
document.fonts?.ready.then(look); look();

/* ---------- полоска «Черновик» ---------- */
const need = [];
if (!SITE.telegram && !SITE.email && !SITE.phone) need.push('контакты для заявок');
if (!SITE.pay) need.push('способ оплаты');
if (!SITE.legal) need.push('реквизиты');
if (need.length) { $('draft').hidden = false; $('draft').firstElementChild.textContent = 'Черновик, заказы пока не принимаем. Осталось добавить: ' + need.join(', ') + '.'; }
}
