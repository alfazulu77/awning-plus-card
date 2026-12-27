/*! Tenda+ / Awning+ card per Home Assistant — https://github.com/alfazulu77/awning-plus-card — MIT */
(() => {
'use strict';
const CARD_VERSION = '1.2.2';
const TXT = {
  it: {
    desc: 'La tua tenda da sole animata, con meteo, sensori e automazioni', open: 'Aperta', closed: 'Chiusa', opening: 'Si sta aprendo', closing: 'Si sta chiudendo', offline: 'Non disponibile', at: 'Aperta al',
    ext: 'Apri', stop: 'Ferma', ret: 'Chiudi', pos: 'Apertura', wx: 'Meteo', wind: 'Vento', gust: 'Raffiche', rain: 'Pioggia', raining: 'Piove', dry: 'Asciutto', temp: 'Temperatura', lux: 'Luce', hum: 'Umidità', led: 'Luci', aFull: 'Complete', aLight: 'Ridotte', aOff: 'Spente', aAuto: 'Predefinite', aTitle: 'Animazioni su questo dispositivo', aNote: 'Vale solo per il dispositivo che stai usando. Se il tablet rallenta, scegli Ridotte o Spente.', sensors: 'Sensori', cmd: 'Comandi', auto: 'Automazioni', info: 'Info', next: 'Prossime ore',
    windNow: 'C’è vento forte', rainNow: 'Sta piovendo', askOpen: 'Vuoi aprire la tenda lo stesso?', openAny: 'Apri lo stesso', cancel: 'Annulla', close: 'Chiudi', del: 'Elimina', save: 'Salva', askDel: 'Vuoi eliminare questa automazione?', delNote: 'Verrà cancellata anche in Home Assistant.',
    prot: 'Protezione', sun: 'Sole e caldo', time: 'Orari', protD: 'Chiude con vento, pioggia o freddo', sunD: 'Apre quando c’è sole e fa caldo', timeD: 'Apre e chiude a ore fisse', add: 'Aggiungi', noProt: 'Nessuna protezione attiva: con il vento la tenda non si chiude da sola.', others: 'Altre automazioni che usano la tenda', noneOwn: 'Nessuna automazione creata da questa card.',
    wAbove: 'Chiudi se il vento supera', wRain: 'Chiudi se piove o nevica', wCold: 'Chiudi se la temperatura scende sotto', wSunset: 'Chiudi al tramonto', wLost: 'Chiudi se il sensore del vento non risponde per 10 minuti', noWind: 'Per la protezione dal vento serve un anemometro o un’entità meteo: aggiungili nelle impostazioni della card.',
    windSrcW: 'Il vento arriva dal servizio meteo: è una stima della zona, non misura le raffiche a casa tua. Per proteggere davvero la tenda serve un anemometro.', windClass: 'Usa il limite scritto nel manuale della tenda. Indicativamente: classe 1 = 28 km/h, classe 2 = 38 km/h, classe 3 = 49 km/h.',
    sTemp: 'Apri sopra', sSky: 'Solo se il cielo è sereno o poco nuvoloso', sLux: 'Solo se la luce supera', sFrom: 'Dalle', sTo: 'Alle', sWind: 'Mai se il vento supera', sBack: 'Richiudi quando non c’è più sole, rinfresca o finisce l’orario', sPos: 'Apri al', onAt: 'Apri alle', offAt: 'Chiudi alle', days: 'Giorni', every: 'tutti i giorni', safe: 'Non aprire con pioggia o vento',
    needOne: 'Scegli almeno una voce.', needTime: 'Controlla orari e giorni.', needSrc: 'Serve almeno un sensore di temperatura, di luce o un’entità meteo.', admin: 'Solo un amministratore può creare o modificare le automazioni.', custom: 'Questa automazione è stata modificata a mano: aprila in Home Assistant.', note: 'Ogni regola è un’automazione vera: la trovi anche in Impostazioni → Automazioni.', failed: 'Comando non riuscito', desc2: 'Creata da Tenda+ card', noEntity: 'Scegli l’entità della tenda nelle impostazioni della card.', notFound: 'Entità non trovata', details: 'Tocca una voce per i dettagli e lo storico.', active: 'attive', limit: 'limite'
  },
  en: {
    desc: 'Your animated awning, with weather, sensors and automations', open: 'Open', closed: 'Closed', opening: 'Opening', closing: 'Closing', offline: 'Unavailable', at: 'Open at',
    ext: 'Open', stop: 'Stop', ret: 'Close', pos: 'Position', wx: 'Weather', wind: 'Wind', gust: 'Gusts', rain: 'Rain', raining: 'Raining', dry: 'Dry', temp: 'Temperature', lux: 'Light', hum: 'Humidity', led: 'Lights', aFull: 'Full', aLight: 'Reduced', aOff: 'Off', aAuto: 'Default', aTitle: 'Animations on this device', aNote: 'Only applies to the device you are using. If the tablet slows down, choose Reduced or Off.', sensors: 'Sensors', cmd: 'Controls', auto: 'Automations', info: 'Info', next: 'Next hours',
    windNow: 'Strong wind', rainNow: 'It is raining', askOpen: 'Open the awning anyway?', openAny: 'Open anyway', cancel: 'Cancel', close: 'Close', del: 'Delete', save: 'Save', askDel: 'Delete this automation?', delNote: 'It will be deleted in Home Assistant too.',
    prot: 'Protection', sun: 'Sun and heat', time: 'Times', protD: 'Closes with wind, rain or cold', sunD: 'Opens when it is sunny and warm', timeD: 'Opens and closes at set times', add: 'Add', noProt: 'No active protection: the awning will not close by itself in the wind.', others: 'Other automations using the awning', noneOwn: 'No automations created by this card.',
    wAbove: 'Close if the wind exceeds', wRain: 'Close if it rains or snows', wCold: 'Close if the temperature drops below', wSunset: 'Close at sunset', wLost: 'Close if the wind sensor is silent for 10 minutes', noWind: 'Wind protection needs an anemometer or a weather entity: add them in the card settings.',
    windSrcW: 'Wind comes from the weather service: it is an area estimate and does not measure gusts at your home. An anemometer is needed for real protection.', windClass: 'Use the limit in your awning manual. As a guide: class 1 = 28 km/h, class 2 = 38 km/h, class 3 = 49 km/h.',
    sTemp: 'Open above', sSky: 'Only if the sky is clear or partly cloudy', sLux: 'Only if light exceeds', sFrom: 'From', sTo: 'To', sWind: 'Never if the wind exceeds', sBack: 'Close again when the sun is gone, it cools down or time is over', sPos: 'Open to', onAt: 'Open at', offAt: 'Close at', days: 'Days', every: 'every day', safe: 'Do not open with rain or wind',
    needOne: 'Choose at least one item.', needTime: 'Check times and days.', needSrc: 'At least a temperature sensor, a light sensor or a weather entity is needed.', admin: 'Only an administrator can create or change automations.', custom: 'This automation was edited by hand: open it in Home Assistant.', note: 'Every rule is a real automation: you also find it in Settings → Automations.', failed: 'Command failed', desc2: 'Created by Awning+ card', noEntity: 'Choose the awning entity in the card settings.', notFound: 'Entity not found', details: 'Tap an item for details and history.', active: 'active', limit: 'limit'
  }
};
const LBL = {
  it: { entity: 'Tenda', name: 'Nome', language: 'Lingua', _fabric: 'Tessuto e strisce', _look: 'Struttura e sfondo', _anim: 'Animazioni', _ctl: 'Comandi', _wx: 'Meteo e sensori che comandano la tenda', _extra: 'Altri termometri e sensori',
    color1: 'Colore 1', color2: 'Colore 2', color3: 'Colore 3 (facoltativo)', stripes: 'Senso delle strisce', pattern: 'Tipo di strisce', stripe_count: 'Numero di strisce', valance: 'Mantovana (bordo davanti)', valance_height: 'Altezza mantovana', valance_color: 'Colore mantovana (facoltativo)',
    frame_color: 'Colore struttura', wall_color: 'Colore muro', floor_color: 'Colore pavimento', door_color: 'Colore porta', show_door: 'Mostra la porta', view: 'Punto di vista', mirror: 'Specchia', scene: 'Sfondo', width_m: 'Larghezza tenda', depth_m: 'Sporgenza tenda', decoration: 'Lucine',
    animations: 'Animazioni', show_wind: 'Tessuto mosso dal vento', show_rain: 'Pioggia e neve', travel_time: 'Secondi per aprirsi del tutto', controls: 'Comandi', invert: 'Inverti (100% = chiusa)', confirm: 'Avvisa se apri con vento o pioggia', show_slider: 'Mostra il riquadro Apertura (percentuale)', show_auto: 'Mostra le automazioni', accent_color: 'Colore dei comandi', light: 'Luci della tenda',
    weather: 'Meteo (vuoto = trovato da solo)', show_weather: 'Mostra il meteo', wind_sensor: 'Anemometro', gust_sensor: 'Raffiche', rain_sensor: 'Sensore pioggia', temperature_sensor: 'Termometro esterno', lux_sensor: 'Sensore di luce', wind_limit: 'Limite vento per gli avvisi', extra: 'Aggiungi termometri, sensori o altre entità', extra_title: 'Titolo del riquadro', x_entity: 'Entità', x_name: 'Nome', x_icon: 'Icona', x_humidity: 'Umidità dello stesso termometro (facoltativa)' },
  en: { entity: 'Awning', name: 'Name', language: 'Language', _fabric: 'Fabric and stripes', _look: 'Frame and background', _anim: 'Animations', _ctl: 'Controls', _wx: 'Weather and sensors controlling the awning', _extra: 'Other thermometers and sensors',
    color1: 'Colour 1', color2: 'Colour 2', color3: 'Colour 3 (optional)', stripes: 'Stripe direction', pattern: 'Stripe type', stripe_count: 'Number of stripes', valance: 'Valance (front edge)', valance_height: 'Valance height', valance_color: 'Valance colour (optional)',
    frame_color: 'Frame colour', wall_color: 'Wall colour', floor_color: 'Floor colour', door_color: 'Door colour', show_door: 'Show door', view: 'Point of view', mirror: 'Mirror', scene: 'Background', width_m: 'Awning width', depth_m: 'Awning projection', decoration: 'Fairy lights',
    animations: 'Animations', show_wind: 'Fabric moved by the wind', show_rain: 'Rain and snow', travel_time: 'Seconds to open fully', controls: 'Controls', invert: 'Invert (100% = closed)', confirm: 'Warn when opening with wind or rain', show_slider: 'Show the Position box (percentage)', show_auto: 'Show automations', accent_color: 'Controls colour', light: 'Awning lights',
    weather: 'Weather (empty = found automatically)', show_weather: 'Show weather', wind_sensor: 'Anemometer', gust_sensor: 'Gusts', rain_sensor: 'Rain sensor', temperature_sensor: 'Outdoor thermometer', lux_sensor: 'Light sensor', wind_limit: 'Wind limit for warnings', extra: 'Add thermometers, sensors or other entities', extra_title: 'Box title', x_entity: 'Entity', x_name: 'Name', x_icon: 'Icon', x_humidity: 'Humidity of the same thermometer (optional)' }
};
const OPT = {
  it: { along: 'Dal muro verso l’esterno', across: 'Parallele al muro', diagonal: 'Diagonali', none: 'Nessuna', regular: 'Tutte uguali', mixed: 'Larghe e sottili', thin: 'Righe sottili', wavy: 'Ondulata', straight: 'Dritta', scalloped: 'A festoni', below: 'Dal basso, di lato', front: 'Di fronte', above: 'Dall’alto', garden: 'Colline', sea: 'Mare', city: 'Città', plain: 'Solo cielo', light: 'Ridotte (solo quando si muove)', off: 'Spente', full: 'Completi', compact: 'Compatti', auto: 'Automatico', party: 'Sempre', christmas: 'Solo a Natale', it: 'Italiano', en: 'English' },
  en: { along: 'From wall outwards', across: 'Parallel to the wall', diagonal: 'Diagonal', none: 'None', regular: 'All equal', mixed: 'Wide and narrow', thin: 'Pinstripes', wavy: 'Wavy', straight: 'Straight', scalloped: 'Scalloped', below: 'From below, side', front: 'Front', above: 'From above', garden: 'Hills', sea: 'Sea', city: 'City', plain: 'Sky only', light: 'Reduced (only when moving)', off: 'Off', full: 'Full', compact: 'Compact', auto: 'Automatic', party: 'Always', christmas: 'Christmas only', it: 'Italiano', en: 'English' }
};
const DEF = { language: 'auto', color1: '#4a322a', color2: '#dcc18f', stripes: 'along', pattern: 'regular', stripe_count: 22, valance: 'wavy', valance_height: 28, frame_color: '#1c1c1f', wall_color: '#ece8e0', floor_color: '#a9a7a2', door_color: '#6d4a35', show_door: true, view: 'below', mirror: false, scene: 'garden', width_m: 4, depth_m: 3, decoration: 'none', animations: 'full', show_wind: true, show_rain: true, travel_time: 25, controls: 'full', invert: false, confirm: true, show_slider: true, show_auto: true, show_weather: true };
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const BAD = ['unknown', 'unavailable', 'none', ''];
const live = e => !!e && !BAD.includes(String(e.state).toLowerCase());
const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
const dom = id => String(id).split('.')[0];
const hex = (c, d = null) => Array.isArray(c) && c.length === 3 ? '#' + c.map(n => clamp(Math.round(+n) || 0, 0, 255).toString(16).padStart(2, '0')).join('') : /^#[0-9a-f]{6}$/i.test(c || '') ? c : d;
const rgbOf = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = rgbOf(a), y = rgbOf(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const RAIN = ['rainy', 'pouring', 'lightning', 'lightning-rainy', 'hail', 'snowy', 'snowy-rainy', 'exceptional'];
const WICON = { 'clear-night': 'weather-night', cloudy: 'weather-cloudy', fog: 'weather-fog', hail: 'weather-hail', lightning: 'weather-lightning', 'lightning-rainy': 'weather-lightning-rainy', partlycloudy: 'weather-partly-cloudy', pouring: 'weather-pouring', rainy: 'weather-rainy', snowy: 'weather-snowy', 'snowy-rainy': 'weather-snowy-rainy', sunny: 'weather-sunny', windy: 'weather-windy', 'windy-variant': 'weather-windy-variant', exceptional: 'alert-circle-outline' };
const KMH = { 'm/s': 3.6, mph: 1.609, kn: 1.852, 'ft/s': 1.097, 'km/h': 1 };
const DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

/* ───────────── Scena 3D su canvas / 3D scene on canvas ───────────── */
function makeScene(cv) {
  const c = cv.getContext('2d'); let W = 400, H = 300, dpr = 1, raf = 0, vis = true, last = 0, tm = 0, run = false, o = null, p = null, drops = [], clouds = [[.12, .16, 1], [.5, .1, .75], [.83, .22, 1.15], [.3, .3, .6]];
  let C, Fv, Rv, Uv, FL, OX = 0, OY = 0;
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
  function camera() {
    const s = Math.max(o.w / 4, o.d / 3.2), V = { below: [[-5, 1.05, 1.95], [0, 2.02, 1.7], .84], front: [[0, 1.55, 8.6], [0, 1.75, 0], 1.12], above: [[-3.3, 4.9, 7.6], [.2, 1.6, .9], 1.12] }[o.view] || [[-5, 1.05, 1.95], [0, 2.02, 1.7], .84];
    C = [V[0][0] * s, V[0][1] * (s * .4 + .6), V[0][2] * s]; Fv = nrm(sub(V[1], C)); Rv = nrm(cross(Fv, [0, 1, 0])); Uv = cross(Rv, Fv); FL = V[2] * Math.min(W, H * 1.34); OX = OY = 0;
    /* inquadra la tenda tutta aperta, qualunque sia la misura / frame the fully open awning, whatever its size */
    const t = .235, y1 = 3.02 - o.d * Math.sin(t), z1 = .2 + o.d * Math.cos(t), b = [[-1, 3.15, .3], [1, 3.15, .3], [-1, y1 - .35, z1], [1, y1 - .35, z1]].map(q => { const k = cam([q[0] * (o.w / 2 + .1), q[1], q[2]]); return [k[0] / Math.max(k[2], .4), -k[1] / Math.max(k[2], .4)]; }), X = b.map(q => q[0]), Y = b.map(q => q[1]), mm = a => [Math.min(...a), Math.max(...a)], [xa, xb] = mm(X), [ya, yb] = mm(Y);
    if (o.w > 4.6 || o.d > 3.6 || o.w < 3.2) { FL = Math.min(W * .86 / (xb - xa), H * .5 / (yb - ya)); OX = -FL * (xa + xb) / 2; OY = H * .36 - H / 2 - FL * (ya + yb) / 2; }
  }
  const cam = P => { const d = sub(P, C); return [dot(d, Rv), dot(d, Uv), dot(d, Fv)]; };
  const scr = q => [W / 2 + (o.mirror ? -1 : 1) * (FL * q[0] / q[2] + OX), H / 2 - FL * q[1] / q[2] + OY];
  const prj = P => { const q = cam(P); q[2] = Math.max(q[2], .15); return scr(q); };
  function poly(pts, fill, stroke, lw) {
    const N = .15, a = pts.map(cam), out = [];
    for (let i = 0; i < a.length; i++) { const u = a[i], v = a[(i + 1) % a.length]; if (u[2] > N) out.push(u); if ((u[2] > N) !== (v[2] > N)) { const t = (N - u[2]) / (v[2] - u[2]); out.push([u[0] + (v[0] - u[0]) * t, u[1] + (v[1] - u[1]) * t, N]); } }
    if (out.length < 3) return; c.beginPath(); out.forEach((q, i) => { const s = scr(q); i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1]); }); c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 1; c.stroke(); }
  }
  function limb(a, b, w, col) { // asta arrotondata / rounded rod
    const qa = cam(a), qb = cam(b); if (qa[2] < .15 || qb[2] < .15) return; const A = scr(qa), B = scr(qb), ra = FL * w / qa[2] / 2, rb = FL * w / qb[2] / 2, an = Math.atan2(B[1] - A[1], B[0] - A[0]), nx = -Math.sin(an), ny = Math.cos(an);
    const g = c.createLinearGradient(A[0] - nx * ra, A[1] - ny * ra, A[0] + nx * ra, A[1] + ny * ra), up = ny > 0 ? [mix(col, '#ffffff', .3), col, mix(col, '#000000', .45)] : [mix(col, '#000000', .45), col, mix(col, '#ffffff', .3)]; up.forEach((k, i) => g.addColorStop(i / 2, k));
    c.fillStyle = g; c.beginPath(); c.arc(A[0], A[1], ra, an + Math.PI / 2, an - Math.PI / 2); c.arc(B[0], B[1], rb, an - Math.PI / 2, an + Math.PI / 2); c.closePath(); c.fill();
  }
  function stripes() { // confini 0..1 e colore / bounds and colour
    const n = clamp(Math.round(o.count), 2, 60), k = [o.c1, o.c2]; if (o.c3) k.push(o.c3); if (o.stripes === 'none') return [[0, 1, o.c1]];
    const ws = i => o.pattern === 'mixed' ? [1.6, .5, .35, .5][i % 4] : o.pattern === 'thin' ? [1.7, .3][i % 2] : 1; let tot = 0; for (let i = 0; i < n; i++) tot += ws(i); let x = 0; const out = [];
    for (let i = 0; i < n; i++) { const w = ws(i) / tot; const col = o.pattern === 'mixed' ? [k[0], k[1], k[2] || k[0], k[1]][i % 4] : k[i % k.length]; out.push([x, x + w, col]); x += w; } return out;
  }
  function draw(t) {
    camera(); const night = o.night, wet = o.rain || o.snow, dull = wet || o.cloud > .7, lit = night ? .58 : dull ? .8 : 1, shade = (h, k = 1) => { const l = lit * k; return l >= 1 ? mix(h, '#ffffff', Math.min(.5, l - 1)) : mix(h, night ? '#0a1022' : '#1c222e', 1 - l); };
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
    /* cielo */
    const g = c.createLinearGradient(0, 0, 0, H * .75), sk = night ? ['#070c1e', '#1a2747'] : dull ? ['#75818f', '#b5bec7'] : o.cloud > .3 ? ['#4f90cf', '#c4def2'] : ['#2478cf', '#a9d5f5']; g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); c.fillStyle = g; c.fillRect(0, 0, W, H);
    const hy = prj([C[0] + Fv[0] * 400, 0, C[2] + Fv[2] * 400])[1];
    if (night && !dull) { c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) { c.globalAlpha = .35 + .4 * Math.abs(Math.sin(i * 7 + t / 1400)); c.fillRect((i * 97.3) % W, (i * 53.9) % Math.max(20, hy * .9), 1.3, 1.3); } c.globalAlpha = 1; }
    if (!dull) { const sx = W * (o.mirror ? .14 : .86), sy = H * .13, r = H * .052, a = c.createRadialGradient(sx, sy, r * .4, sx, sy, r * 4.4); a.addColorStop(0, night ? '#dfe8ff88' : '#fff3b0cc'); a.addColorStop(1, '#ffffff00'); c.fillStyle = a; c.beginPath(); c.arc(sx, sy, r * 4.4, 0, 7); c.fill(); c.fillStyle = night ? '#eef2ff' : '#fff6cf'; c.beginPath(); c.arc(sx, sy, r, 0, 7); c.fill(); if (night) { c.fillStyle = sk[0]; c.beginPath(); c.arc(sx + r * .45, sy - r * .2, r * .85, 0, 7); c.fill(); } }
    const nc = Math.round(o.cloud * 4); for (let i = 0; i < nc; i++) { const q = clouds[i], x = ((q[0] + t / 1000 * (.002 + o.wind * .0002)) % 1.3 - .15) * W, y = q[1] * H, s = q[2] * H * .1; c.fillStyle = night ? '#39456699' : dull ? '#8f99a4cc' : '#ffffffdd'; c.beginPath(); [[-1.1, .2, .6], [-.4, -.15, .85], [.45, -.05, .75], [1.1, .22, .55]].forEach(b => { c.moveTo(x + b[0] * s + b[2] * s, y + b[1] * s); c.arc(x + b[0] * s, y + b[1] * s, b[2] * s, 0, 7); }); c.fill(); }
    if (o.scene === 'sea') { const s = c.createLinearGradient(0, hy - H * .02, 0, H); s.addColorStop(0, shade('#2f7fb0')); s.addColorStop(1, shade('#1d5478')); c.fillStyle = s; c.fillRect(0, hy - H * .02, W, H); }
    else if (o.scene === 'city') { for (let i = 0; i < 16; i++) { const w = W / 13, h = H * (.05 + ((i * 37) % 11) / 70); c.fillStyle = shade(i % 2 ? '#8390a0' : '#6d7a8b'); c.fillRect(i * w - 9, hy - h, w * .92, h + 4); if (night) { c.fillStyle = '#ffd98a'; for (let k = 0; k < 4; k++) c.fillRect(i * w - 4 + (k % 2) * w * .4, hy - h + 5 + (k >> 1) * 8, 2.4, 3); } } }
    else if (o.scene !== 'plain') [['#7f9fb0', .085, 1.1], ['#5f8a63', .05, 2.3], ['#3f6e42', .02, 4]].forEach(([k, h, f], j) => { c.fillStyle = shade(k); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W + 8; x += 8) c.lineTo(x, hy - H * h * (1 + .5 * Math.sin(x / W * 6.3 * f + j * 2)) + H * .015); c.lineTo(W, H); c.fill(); });
    c.fillStyle = shade(o.scene === 'sea' ? '#c9b48c' : '#5a7a4c'); if (o.scene !== 'sea') c.fillRect(0, hy, W, H - hy);
    /* pavimento, muro, porta */
    const X = Math.max(o.w / 2 + 1.1, 3), Z = o.d + 1.6, fl = [[-X * 3, 0, 0], [X, 0, 0], [X, 0, Z], [-X * 3, 0, Z]]; poly(fl, shade(o.floor)); c.save();
    for (let z = .8; z < Z; z += .8) poly([[-X * 3, 0, z], [X, 0, z], [X, 0, z + .012], [-X * 3, 0, z + .012]], shade(o.floor, .8)); for (let x = -7.2; x < X; x += .8) poly([[x, 0, 0], [x + .012, 0, 0], [x + .012, 0, Z], [x, 0, Z]], shade(o.floor, .8)); c.restore();
    const wl = [[-X * 3, 0, 0], [X, 0, 0], [X, 3.7, 0], [-X * 3, 3.7, 0]]; poly(wl, shade(o.wall, dull || night ? .95 : 1)); poly([[-X * 3, 0, .01], [X, 0, .01], [X, .14, .01], [-X * 3, .14, .01]], shade(o.wall, .72));
    poly([[X, 0, 0], [X, 0, -3], [X, 3.7, -3], [X, 3.7, 0]], shade(o.wall, .72)); poly([[-X * 3, 3.7, .35], [X + .3, 3.7, .35], [X + .3, 3.86, .35], [-X * 3, 3.86, .35]], shade(o.door, .8)); poly([[-X * 3, 3.7, 0], [X + .3, 3.7, 0], [X + .3, 3.7, .35], [-X * 3, 3.7, .35]], shade(o.door, .5));
    if (o.showDoor) {
      const x0 = -.85, x1 = .85, y1 = 2.2; poly([[x0 - .09, 0, .012], [x1 + .09, 0, .012], [x1 + .09, y1 + .09, .012], [x0 - .09, y1 + .09, .012]], shade(o.door, .75));
      for (const [a, b] of [[x0, -.03], [.03, x1]]) { poly([[a, 0, .016], [b, 0, .016], [b, y1, .016], [a, y1, .016]], shade(o.door)); poly([[a + .1, .5, .02], [b - .1, .5, .02], [b - .1, y1 - .1, .02], [a + .1, y1 - .1, .02]], night ? '#ffcf7a' : dull ? '#6f8291' : '#8fb9d6'); if (!night) poly([[a + .16, 1.5, .022], [a + .3, 1.5, .022], [b - .16, y1 - .16, .022], [b - .34, y1 - .16, .022]], '#ffffff44'); poly([[a + .1, 1.28, .024], [b - .1, 1.28, .024], [b - .1, 1.35, .024], [a + .1, 1.35, .024]], shade(o.door)); }
    }
    /* geometria tenda */
    const w2 = o.w / 2, y0 = 3.02, z0 = .2, tilt = .235, D = Math.max(.06, p * o.d), end = [y0 - D * Math.sin(tilt), z0 + D * Math.cos(tilt)], wind = o.showWind ? clamp(o.wind / 45, 0, 1.2) : 0, ph = t / 1000;
    const fab = (x, s) => { const k = Math.sin(Math.PI * s) * p; return [x, y0 + (end[0] - y0) * s - .05 * k + k * wind * .055 * Math.sin(ph * 5.2 + s * 5 + x * 1.1), z0 + (end[1] - z0) * s]; };
    /* ombra */
    if (!night && !dull && p > .04) { const sx = .22, sz = -.32, sh = P => [P[0] - P[1] * sx, 0.004, P[2] + P[1] * sz], a = [[-w2, y0, z0], [w2, y0, z0], [w2, end[0], end[1]], [-w2, end[0], end[1]]], f = a.map(sh); c.globalAlpha = .3 * (1 - o.cloud * .5);
      const wallHit = (P) => { const k = P[2] / -sz; return [P[0] - k * sx, P[1] - k, .03]; }; const lo = wallHit([-w2, end[0], end[1]]), lr = wallHit([w2, end[0], end[1]]);
      if (f[2][2] > 0) { poly([[f[0][0] + .0, .004, Math.max(0, f[0][2])], [f[1][0], .004, Math.max(0, f[1][2])], f[2], f[3]], '#0b1020'); poly([[-w2, y0, .03], [w2, y0, .03], [f[1][0], 0, .03], [f[0][0], 0, .03]], '#0b1020'); } else poly([[-w2, y0, .03], [w2, y0, .03], [lr[0], Math.max(0, lr[1]), .03], [lo[0], Math.max(0, lo[1]), .03]], '#0b1020'); c.globalAlpha = 1; }
    rainfx(t, .6);
    const nrmY = [0, Math.cos(tilt), Math.sin(tilt)], under = dot(nrmY, sub(C, [0, y0, z0])) < 0, S = stripes(), glow = under ? (night ? .8 : dull ? .8 : .9) : 1.02;
    const fabric = () => {
      const n = 12, along = o.stripes === 'along' || o.stripes === 'none';
      if (S.length > 1) { const q = []; for (let i = 0; i <= n; i++) q.push(fab(-w2, i / n)); for (let i = n; i >= 0; i--) q.push(fab(w2, i / n)); poly(q, shade(o.c1 === o.c2 ? o.c1 : mix(o.c1, o.c2, .5), glow)); } /* fondo: niente fessure tra le strisce / backing: no gaps between stripes */
      if (along) for (const [a, b, col] of S) { const xa = -w2 + a * o.w, xb = -w2 + b * o.w + .004, q = []; for (let i = 0; i <= n; i++) q.push(fab(xa, i / n)); for (let i = n; i >= 0; i--) q.push(fab(xb, i / n)); poly(q, shade(col, glow)); }
      else if (o.stripes === 'across') { const cyc = o.d; for (const [a, b, col] of S) { const s1 = 1 - a * cyc / D, s0 = 1 - b * cyc / D; if (s1 <= 0) continue; const lo = Math.max(0, s0) - .002, m = 5, q = []; for (let i = 0; i <= m; i++) q.push(fab(-w2 + o.w * i / m, s1)); for (let i = m; i >= 0; i--) q.push(fab(-w2 + o.w * i / m, Math.max(0, lo))); poly(q, shade(col, glow)); } }
      else { const L = o.w + o.d, q0 = [fab(-w2, 0), fab(w2, 0), fab(w2, 1), fab(-w2, 1)]; poly(q0, shade(o.c1, glow)); c.save(); c.beginPath(); q0.map(prj).forEach((s, i) => i ? c.lineTo(...s) : c.moveTo(...s)); c.clip(); for (const [a, b, col] of S) { const ua = a * L, ub = b * L, at = (u, s) => fab(-w2 + u - (1 - s) * D - (o.d - D) * 0, s); poly([at(ua, 1), at(ub + .01, 1), at(ub + .01, 0), at(ua, 0)], shade(col, glow)); } c.restore(); }
      if (night && o.led) { const m = prj([0, end[0], end[1]]), r = c.createRadialGradient(m[0], m[1], 2, m[0], m[1], W * .5); r.addColorStop(0, '#ffdf9a66'); r.addColorStop(1, '#ffdf9a00'); c.fillStyle = r; c.fillRect(0, 0, W, H); }
      if (!night && under && !dull) { c.save(); c.globalAlpha = .1; poly([fab(-w2, .1), fab(w2, .1), fab(w2, 1), fab(-w2, 1)], '#fff2c0'); c.restore(); }
    };
    const arms = () => {
      const L = Math.min(o.d * .515, o.w / 2 - .32) , reach = Math.min(D, L * 1.995), sh = w2 - .22, el = Math.sqrt(Math.max(0, L * L - reach * reach / 4)); const fr = o.frame;
      for (const s of (C[0] < 0 ? [1, -1] : [-1, 1])) { const A = [s * sh, y0 - .16, z0 + .02], B = [s * sh, end[0] - .07, end[1] - .03], E = [s * (sh - el), (A[1] + B[1]) / 2 - .02, (A[2] + B[2]) / 2]; limb(A, E, .075, shade(fr)); limb(E, B, .062, shade(fr, 1.04)); const e = cam(E); if (e[2] > .2) { const q = scr(e); c.fillStyle = shade(fr, 1.12); c.beginPath(); c.arc(q[0], q[1], FL * .055 / e[2], 0, 7); c.fill(); } }
    };
    const box = () => { const fr = o.frame, a = -w2 - .1, b = w2 + .1; poly([[a, y0 - .13, .02], [b, y0 - .13, .02], [b, y0 - .13, z0 + .1], [a, y0 - .13, z0 + .1]], shade(fr, .8)); poly([[a, y0 - .13, z0 + .1], [b, y0 - .13, z0 + .1], [b, y0 + .13, z0 + .06], [a, y0 + .13, z0 + .06]], shade(fr, 1.08)); poly([[a, y0 + .13, .02], [b, y0 + .13, .02], [b, y0 + .13, z0 + .06], [a, y0 + .13, z0 + .06]], shade(fr, 1.18)); for (const x of C[0] < a ? [a] : C[0] > b ? [b] : []) poly([[x, y0 - .13, .02], [x, y0 + .13, .02], [x, y0 + .13, z0 + .06], [x, y0 - .13, z0 + .1]], shade(fr, 1.25)); };
    const bar = () => {
      const f = o.frame, h = o.vh / 100, zf = end[1] + .05, vis2 = o.valance !== 'none' && h > 0;
      if (vis2) {
        const bot = x => { const u = (x + w2) / o.w; return o.valance === 'straight' ? h : o.valance === 'scalloped' ? h * (.78 + .3 * Math.abs(Math.sin(u * Math.PI * Math.round(o.w * 3)))) : h * (.94 + .09 * Math.sin(u * Math.PI * 2 * Math.round(o.w * 1.6))); };
        const amp = .012 + wind * .13, fz = (x, k) => zf + k * amp * Math.sin(x * 4.2 + ph * (2 + wind * 6)) + k * wind * .06, fy = (x, k) => end[0] - .05 - bot(x) * k * (1 - wind * .08 * (1 + Math.sin(ph * 4 + x * 3)));
        const col = o.vcol, seg = o.vcol || o.stripes === 'none' ? [[0, 1, col || o.c1]] : o.stripes === 'across' ? null : S;
        if (seg) for (const [a, b, k] of seg) { const xa = -w2 + a * o.w, xb = -w2 + b * o.w + .004, m = Math.max(2, Math.ceil((xb - xa) / .06)), q = [[xa, end[0] - .03, zf], [xb, end[0] - .03, zf]]; for (let i = m; i >= 0; i--) { const x = xa + (xb - xa) * i / m; q.push([x, fy(x, 1), fz(x, 1)]); } poly(q, shade(k, .97 + .05 * Math.sin(xa * 4.2 + ph * (2 + wind * 6)))); }
        else { const r = 4, m = 60; for (let j = 0; j < r; j++) { const q = []; for (let i = 0; i <= m; i++) { const x = -w2 + o.w * i / m; q.push([x, fy(x, j / r), fz(x, j / r)]); } for (let i = m; i >= 0; i--) { const x = -w2 + o.w * i / m; q.push([x, fy(x, (j + 1) / r), fz(x, (j + 1) / r)]); } poly(q, shade(j % 2 ? o.c2 : o.c1, .98)); } }
      }
      const a = -w2 - .05, b = w2 + .05; poly([[a, end[0] - .07, zf - .05], [b, end[0] - .07, zf - .05], [b, end[0] - .07, zf + .02], [a, end[0] - .07, zf + .02]], shade(f, .8)); poly([[a, end[0] - .07, zf - .06], [b, end[0] - .07, zf - .06], [b, end[0] + .05, zf - .06], [a, end[0] + .05, zf - .06]], shade(f, .9)); poly([[a, end[0] - .07, zf + .02], [b, end[0] - .07, zf + .02], [b, end[0] + .05, zf + .015], [a, end[0] + .05, zf + .015]], shade(f, 1.1)); if (C[0] < a) poly([[a, end[0] - .07, zf - .05], [a, end[0] - .07, zf + .02], [a, end[0] + .05, zf + .015], [a, end[0] + .05, zf - .05]], shade(f, 1.3)); 
      if (o.led) { c.save(); c.shadowColor = '#ffd27a'; c.shadowBlur = 12; const A = prj([-w2, end[0] - .075, zf - .06]), B = prj([w2, end[0] - .075, zf - .06]); c.strokeStyle = '#fff0c4'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); c.restore(); }
      if (o.lights) { for (let i = 0; i <= 18; i++) { const u = i / 18, x = -w2 + o.w * u, q = cam([x, end[0] - .1 - .11 * Math.abs(Math.sin(u * Math.PI * 4.5)), zf + .09]); if (q[2] < .2) continue; const s = scr(q), k = ['#ff5a5a', '#ffd34b', '#5ab8ff', '#6dff8f'][i % 4]; c.globalAlpha = .55 + .45 * Math.sin(ph * 3 + i * 1.9); c.fillStyle = k; c.shadowColor = k; c.shadowBlur = 9; c.beginPath(); c.arc(s[0], s[1], FL * .035 / q[2], 0, 7); c.fill(); } c.shadowBlur = 0; c.globalAlpha = 1; }
    };
    if (o.view === 'below' && under) { fabric(); box(); arms(); bar(); } else if (under) { fabric(); arms(); box(); bar(); } else { arms(); box(); fabric(); bar(); }
    rainfx(t, 1);
    if (o.showWind && o.wind >= 20) { c.strokeStyle = night ? '#ffffff44' : '#ffffff88'; c.lineCap = 'round'; c.lineWidth = 1.6; for (let i = 0; i < 5; i++) { const k = ((ph * (.25 + o.wind / 160) + i * .21) % 1), x = (k * 1.5 - .3) * W, y = H * (.3 + i * .13); c.globalAlpha = Math.sin(k * Math.PI); c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 26, y - 7, x + 46, y + 7, x + 74, y - 2); c.stroke(); } c.globalAlpha = 1; }
  }
  function rainfx(t, k) {
    if (!o.showRain || !(o.rain || o.snow)) return; const n = o.rain > 1 ? 120 : 60; while (drops.length < 240) drops.push([Math.random(), Math.random(), .6 + Math.random() * .6]); c.strokeStyle = '#d9ecff'; c.fillStyle = '#fff'; c.lineWidth = 1; c.globalAlpha = .5 * k; const off = k < 1 ? 120 : 0, sl = o.wind / 90;
    for (let i = off; i < off + n; i++) { const d = drops[i]; if (o.snow) { const y = (d[1] + t / 9000 * d[2]) % 1, x = (d[0] + Math.sin(t / 1300 + i) * .012 + y * sl * .3 + 1) % 1; c.beginPath(); c.arc(x * W, y * H, 1 + d[2], 0, 7); c.fill(); } else { const y = (d[1] + t / 750 * d[2]) % 1, x = (d[0] + y * sl * .4) % 1; c.beginPath(); c.moveTo(x * W, y * H); c.lineTo(x * W + sl * 9, y * H + 9 * d[2]); c.stroke(); } } c.globalAlpha = 1;
  }
  function step(dt) { // movimento verso la posizione vera / move towards the real position
    if (p === null) p = o.pos; const tg = o.moving ? (o.moving > 0 ? 1 : 0) : o.pos; let sp = o.moving ? 1 / Math.max(3, o.travel) : .75;
    if (o.moving && o.track && o.fresh) { const e = (o.pos - p) * o.moving; if (e > .04) sp *= 1 + e * 8; else if (e < -.12) sp *= .25; }
    const d = tg - p; p = Math.abs(d) <= sp * dt ? tg : p + Math.sign(d) * sp * dt; return p !== tg;
  }
  const mv = () => o.moving || p !== o.pos, busy = () => o.anim && (mv() || !o.light && ((o.showWind && o.wind > 4 && p > .02) || (o.showRain && (o.rain || o.snow)) || o.lights));
  function loop(t) { raf = 0; if (!vis || !o) return; const dt = clamp((t - last) / 1000, 0, .15); last = t; step(dt); draw(t); if (api.onpos) api.onpos(p); if (busy()) { run = true; if (mv() && !o.light) raf = requestAnimationFrame(loop); else { clearTimeout(tm); tm = setTimeout(() => { if (!raf) raf = requestAnimationFrame(loop); }, mv() ? 45 : 60); } } else run = false; }
  const halt = () => { clearTimeout(tm); cancelAnimationFrame(raf); raf = 0; run = false; };
  const kick = () => { if (!o || !vis) return; if (!o.anim) { halt(); p = o.pos; draw(0); api.onpos && api.onpos(p); return; } if (mv()) clearTimeout(tm), run = !!raf; if (!run) { last = performance.now(); run = true; raf = raf || requestAnimationFrame(loop); } };
  const api = { set(n) { n.fresh = !!(o && n.moving && o.moving === n.moving && (o.fresh || o.pos !== n.pos)); o = n; if (p === null) p = o.moving ? (o.track ? o.pos : o.moving > 0 ? 0 : 1) : o.pos; kick(); }, size(w) { dpr = Math.min(2, window.devicePixelRatio || 1); W = Math.max(200, w); H = Math.round(W * .74); cv.width = W * dpr; cv.height = H * dpr; if (o && W) { draw(performance.now()); kick(); } }, visible(v) { vis = v; if (v) kick(); else halt(); }, stop() { vis = false; halt(); }, get p() { return p; }, setp(v) { p = v; } };
  return api;
}

const CSS = `:host{display:block;container-type:inline-size;--ac:#ff8a3d}
ha-card{position:relative;overflow:hidden;color:#fff;border-radius:var(--stove-radius,22px);border:none;padding:14px;box-sizing:border-box}
.bg-transparent{background:none!important;box-shadow:none!important}
.bg-dark{background:linear-gradient(155deg,#232c40 0%,#141a28 65%)}
.bg-theme{background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color)}
button{font:inherit;color:inherit;border:0;background:none;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
button:focus-visible{outline:2px solid var(--ac);outline-offset:2px}
button:disabled{opacity:.4;cursor:default}
.head{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;position:relative;z-index:3}
.nm{font-size:18px;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pill{display:flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;font-size:13px;font-weight:600;color:var(--pc);background:#0006;flex:none;max-width:60%}
.pill span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pill i{width:8px;height:8px;border-radius:50%;background:var(--pc);flex:none}
.busy .pill i{animation:bk 1.3s infinite}
@keyframes bk{50%{opacity:.2}}
.main{display:flex;flex-direction:column;gap:12px}
.tag{position:absolute;z-index:3;display:flex;align-items:center;gap:4px;padding:5px 9px;border-radius:99px;background:#0d121dd9;border:1px solid #ffffff1f;color:#fff;font-size:12px;font-weight:600;white-space:nowrap;--mdc-icon-size:15px;min-height:28px;box-sizing:border-box}
.tag ha-icon{color:var(--ac)}
.panel{display:flex;flex-direction:column;gap:10px;min-width:0}
.box{background:#ffffff10;border-radius:18px;padding:12px}
.bg-theme .box,.bg-theme .bt{background:rgba(127,127,127,.14)}.bg-transparent .box{background:#141a28e6}.bg-room .box{background:#17120ecc}
.row{display:flex;align-items:center;justify-content:space-between;gap:10px}
.cap{font-size:12px;opacity:.72;display:flex;align-items:center;gap:6px;--mdc-icon-size:16px}
.big{font-size:32px;font-weight:700;line-height:1.1;font-variant-numeric:tabular-nums}.big small{font-size:.5em}
.rnd{width:50px;height:50px;border-radius:50%;background:#ffffff1a;display:grid;place-items:center;--mdc-icon-size:26px;flex:none;transition:transform .12s}
.rnd:active{transform:scale(.92)}
.seg{display:flex;gap:5px;margin-top:9px}
.seg button{flex:1;min-width:0;height:42px;border-radius:12px;background:#ffffff14;font-weight:600;font-size:14px;overflow:hidden;text-overflow:ellipsis}
.seg button.on{background:var(--ac);color:#1c0d02}
.wrap{flex-wrap:wrap}.wrap button{flex:1 1 60px}
.btns{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:8px}
.bt{display:flex;align-items:center;justify-content:center;gap:7px;height:48px;border-radius:15px;background:#ffffff14;font-weight:600;font-size:14px;--mdc-icon-size:20px;min-width:0;padding:0 8px}
.bg-transparent .bt{background:#141a28e6}.bg-room .bt{background:#17120ecc}
.bt.on,.bg-transparent .bt.on,.bg-room .bt.on,.bg-theme .bt.on{background:var(--ac);color:#1c0d02}
.tls{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:8px;margin-top:10px}.tl{background:#ffffff0f;border-radius:14px;min-width:0;overflow:hidden}.bg-theme .tl{background:rgba(127,127,127,.14)}.tl button{display:block;width:100%;text-align:left;padding:10px 12px}.tn{display:flex;align-items:center;gap:6px;font-size:13px;--mdc-icon-size:18px}.tn ha-icon{flex:none}.tn span{opacity:.8;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tl b{display:block;font-size:22px;margin-top:4px;font-variant-numeric:tabular-nums;white-space:nowrap}.tl .hm{display:flex;align-items:center;gap:5px;padding:0 12px 10px;min-height:30px;font-size:14px;font-weight:600;color:#4fb0ff;--mdc-icon-size:17px}
.chips{display:flex;flex-wrap:wrap;gap:7px}.chip{display:flex;align-items:center;gap:6px;padding:7px 11px;min-height:34px;border-radius:99px;background:#ffffff10;font-size:13px;--mdc-icon-size:16px}
.bg-transparent .chip,.bg-room .chip{background:#141a28e6}.bg-theme .chip{background:rgba(127,127,127,.14)}
.chip ha-icon{color:var(--ac)}
.msg{padding:26px 12px;text-align:center;font-size:15px}
.hz .main{flex-direction:row;align-items:center;gap:22px}.hz .stage{flex:0 0 46%;margin:0}.hz .panel{flex:1}
dialog{border:0;padding:0;background:none;color:#fff;max-width:none;max-height:none;width:100%;height:100%;margin:0;overflow:hidden}
dialog::backdrop{background:#000a;backdrop-filter:blur(3px)}
.sheet{position:absolute;left:50%;transform:translateX(-50%);bottom:0;width:min(100%,480px);max-height:88%;overflow:auto;box-sizing:border-box;background:linear-gradient(170deg,#252e43,#121722);border-radius:26px 26px 0 0;padding:16px 18px calc(22px + env(safe-area-inset-bottom));font-family:var(--ha-font-family-body,var(--paper-font-body1_-_font-family,Roboto,sans-serif))}
@media(min-width:700px) and (min-height:560px){.sheet{bottom:auto;top:50%;transform:translate(-50%,-50%);border-radius:26px;padding-bottom:22px}}
.tabs{display:flex;gap:5px;margin:14px 0 16px;background:#0004;border-radius:15px;padding:4px}
.tabs button{flex:1 1 auto;padding:0 4px;height:42px;border-radius:12px;font-size:13px;font-weight:600;opacity:.75}.tabs button.on{background:#ffffff1f;opacity:1}
.dial{display:flex;align-items:center;justify-content:center;gap:22px;margin:8px 0 4px}.dial .rnd{width:62px;height:62px;--mdc-icon-size:30px}
.dial .v{font-size:58px;font-weight:700;min-width:140px;text-align:center;font-variant-numeric:tabular-nums}.dial .v small{font-size:.45em}
input[type=range]{width:100%;height:34px;accent-color:var(--ac);margin:8px 0;touch-action:pan-x}
.sub{text-align:center;opacity:.75;font-size:14px;margin-bottom:10px}
.li{display:flex;width:100%;align-items:center;gap:12px;padding:12px 4px;border-bottom:1px solid #ffffff14;text-align:left;font-size:15px;min-height:46px;box-sizing:border-box;--mdc-icon-size:21px}
.li ha-icon{color:var(--ac)}.li span{flex:1}.li b{font-weight:600}
.ask{text-align:center;padding:8px 0}.ask h3{margin:8px 0;font-size:20px}.ask p{opacity:.8;font-size:14px;line-height:1.45}.ask .btns{margin-top:18px}
.au{display:flex;align-items:center;gap:10px;min-height:46px;border-bottom:1px solid #8884}.au:last-child{border:0}.aun{flex:1;min-width:0;display:flex;align-items:center;gap:9px;text-align:left;font-size:14px;font-weight:500;min-height:44px;--mdc-icon-size:19px}.aun ha-icon{color:var(--ac);flex:none}
.sw{width:46px;height:27px;border-radius:99px;background:#8888;position:relative;flex:none;transition:background .2s}.sw i{position:absolute;left:3px;top:3px;width:21px;height:21px;border-radius:50%;background:#fff;transition:transform .2s}.sw.on{background:var(--ac)}.sw.on i{transform:translateX(19px)}
.rnd.sm{width:38px;height:38px;--mdc-icon-size:21px}.fr{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:50px}.ck{display:flex;align-items:center;gap:10px;font-size:15px;cursor:pointer}.ck input{width:21px;height:21px;accent-color:var(--ac);flex:none;margin:0}
input[type=time]{background:#ffffff14;color:#fff;border:0;border-radius:12px;height:44px;padding:0 12px;font:inherit;font-size:18px;font-weight:600;color-scheme:dark}input[type=time]:disabled{opacity:.35}
.mini{display:flex;align-items:center;gap:8px}.mini button{width:42px;height:42px;border-radius:50%;background:#ffffff1a;font-size:22px}.mini b{min-width:52px;text-align:center;font-size:17px}
.toast{color:#ff8f86;font-size:13px;text-align:center}
.noan *{animation:none!important}.noan .smk,.noan .heat{display:none}
@media(prefers-reduced-motion:reduce){.heat i,.smk i,.led,.busy .pill i{animation:none}}

.scene{position:relative;border-radius:18px;overflow:hidden;line-height:0;cursor:pointer;display:block;width:100%;background:#79b3e0}.scene canvas{width:100%;display:block}
.pct{position:absolute;left:10px;bottom:10px;line-height:1.1;background:#0d121dcc;border-radius:14px;padding:7px 12px;font-size:21px;font-weight:700;color:#fff}.pct small{font-size:11px;font-weight:600;opacity:.8;display:block;margin-bottom:2px}
.ovr{position:absolute;right:8px;bottom:10px;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:66%;line-height:1.2}.ovr .tag{position:static}.tag.bad{background:#b3261ee6}
.hz .main{align-items:flex-start}.hz .stagew{flex:0 0 52%}.stagew{min-width:0}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.three .bt{height:56px;flex-direction:column;gap:2px;font-size:13px}
.wx{display:flex;align-items:center;gap:12px;width:100%;text-align:left}.wx>ha-icon{--mdc-icon-size:40px;color:#ffd166}.wx b{font-size:24px;display:block}.wx span{font-size:13px;opacity:.8}
.fc{display:flex;gap:6px;overflow-x:auto;margin-top:12px;scrollbar-width:none}.fc div{flex:1 0 50px;text-align:center;font-size:12px;--mdc-icon-size:22px;background:#ffffff0d;border-radius:12px;padding:8px 2px}.fc b{display:block;font-size:14px;margin:2px 0}.fc .hi{color:#ff8f86;font-weight:700}
.add{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:11px 12px;border-radius:15px;background:#ffffff10;margin-top:8px;--mdc-icon-size:24px}.add ha-icon{color:var(--ac);flex:none}.add b{display:block;font-size:14.5px}.add span span{font-size:12.5px;opacity:.75}.add>span{flex:1}
.warn{background:#ffb02022;border:1px solid #ffb02055;border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.4;margin:10px 0}
.nt{font-size:12.5px;opacity:.75;line-height:1.4;margin:6px 0}.fr .ck span{line-height:1.3}.sheet .cap{white-space:nowrap}
`;
let UID = 0;
class AwningPlusCard extends HTMLElement {
  constructor() {
    super(); this.attachShadow({ mode: 'open' }); this._u = ++UID; this._pend = {}; this._tab = null; const R = this.shadowRoot;
    R.addEventListener('click', e => { if (e.target.tagName === 'DIALOG') return this._closeDlg(); const b = e.composedPath().find(n => n.dataset && n.dataset.a); if (b && !b.disabled) this._act(b.dataset.a, b.dataset.v); });
    R.addEventListener('input', e => { if (e.target.type !== 'range') return; if (e.target.dataset.f) { this._f[e.target.dataset.f] = +e.target.value; const o = e.target.parentNode.querySelector('output'); if (o) o.textContent = e.target.value + '%'; return; } this._drag = true; R.querySelectorAll('.pv').forEach(x => { x.textContent = e.target.value + '%'; }); });
    R.addEventListener('change', e => { const t = e.target, k = t.dataset && t.dataset.f; if (k && this._f) { if (t.type === 'checkbox') { this._f[k] = t.checked; this._sheet(true); } else if (t.type !== 'range') this._f[k] = t.value; return; } if (t.type === 'range') { this._drag = false; this._act('pos', t.value); } });
  }
  static getStubConfig(h) { const c = Object.keys((h && h.states) || {}).filter(e => dom(e) === 'cover'); return { entity: c.find(e => h.states[e].attributes.device_class === 'awning' || /tenda|awning|markise|store/.test(e)) || c[0] || '' }; }
  static getConfigForm() {
    const l = (document.querySelector('home-assistant')?.hass?.language || navigator.language || 'en').startsWith('it') ? 'it' : 'en';
    const sel = (name, ...v) => ({ name, selector: { select: { mode: 'dropdown', options: v.map(x => ({ value: x, label: OPT[l][x] || x })) } } }), bool = name => ({ name, selector: { boolean: {} } }), text = name => ({ name, selector: { text: {} } }), rgb = name => ({ name, selector: { color_rgb: {} } });
    const n = (name, min, max, step, unit) => ({ name, selector: { number: { min, max, step, mode: 'slider', unit_of_measurement: unit } } }), ent = (name, ...domain) => ({ name, selector: { entity: { domain } } }), grid = schema => ({ type: 'grid', name: '', schema }), exp = (name, icon, schema) => ({ type: 'expandable', name, title: LBL[l][name], icon, flatten: true, schema });
    const x = k => LBL[l]['x_' + k];
    return { schema: [ent('entity', 'cover'), grid([text('name'), sel('language', 'auto', 'it', 'en')]),
      exp('_fabric', 'mdi:palette-swatch', [grid([rgb('color1'), rgb('color2'), rgb('color3'), sel('stripes', 'along', 'across', 'diagonal', 'none'), sel('pattern', 'regular', 'mixed', 'thin'), sel('valance', 'wavy', 'scalloped', 'straight', 'none'), rgb('valance_color')]), n('stripe_count', 2, 60, 1), n('valance_height', 0, 50, 1, 'cm')]),
      exp('_wx', 'mdi:weather-partly-cloudy', [bool('show_weather'), ent('weather', 'weather'), ent('wind_sensor', 'sensor'), ent('gust_sensor', 'sensor'), ent('rain_sensor', 'binary_sensor', 'sensor'), ent('temperature_sensor', 'sensor'), ent('lux_sensor', 'sensor'), n('wind_limit', 10, 80, 1, 'km/h')]),
      exp('_extra', 'mdi:thermometer-plus', [text('extra_title'), { name: 'extra', selector: { object: { multiple: true, reorder: true, label_field: 'entity', description_field: 'name', fields: { entity: { label: x('entity'), required: true, selector: { entity: {} } }, name: { label: x('name'), selector: { text: {} } }, humidity: { label: x('humidity'), selector: { entity: { domain: 'sensor', device_class: 'humidity' } } }, icon: { label: x('icon'), selector: { icon: {} } } } } } }]),
      exp('_look', 'mdi:home-variant', [grid([sel('view', 'below', 'front', 'above'), sel('scene', 'garden', 'sea', 'city', 'plain'), rgb('frame_color'), rgb('wall_color'), rgb('floor_color'), rgb('door_color'), sel('decoration', 'none', 'party', 'christmas'), bool('show_door'), bool('mirror')]), n('width_m', 2, 7, .1, 'm'), n('depth_m', 1, 4, .1, 'm')]),
      exp('_anim', 'mdi:animation-play', [sel('animations', 'full', 'light', 'off'), grid([bool('show_wind'), bool('show_rain')]), n('travel_time', 3, 120, 1, 's')]),
      exp('_ctl', 'mdi:gesture-tap-button', [grid([sel('controls', 'full', 'compact', 'none'), rgb('accent_color'), bool('invert'), bool('confirm'), bool('show_slider'), bool('show_auto')]), ent('light', 'light', 'switch')])
    ], computeLabel: s => LBL[l][s.name] || s.title || s.name };
  }
  setConfig(c) { if (!c || typeof c !== 'object') throw new Error('Configurazione non valida / Invalid configuration'); this._c = { ...DEF, ...c }; this._built = false; if (this._hass) this._render(); }
  getCardSize() { return 9; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }
  set hass(h) { const old = this._hass; this._hass = h; if (!this._c) return; if (old && Object.keys(old.states).length !== Object.keys(h.states).length) this._relT = 0; if (!this._built || !old || this._watch().some(id => old.states[id] !== h.states[id])) this._render(); }
  get hass() { return this._hass; }
  connectedCallback() { this._ro = new ResizeObserver(() => this._fit()); this._ro.observe(this); this._io = new IntersectionObserver(e => { this._seen = e[e.length - 1].isIntersecting; this._sc && this._sc.visible(this._seen && !document.hidden); }); this._io.observe(this); this._vh = () => this._sc && this._sc.visible(this._seen !== false && !document.hidden); document.addEventListener('visibilitychange', this._vh); if (this._c && this._hass) this._render(); }
  disconnectedCallback() { this._ro?.disconnect(); this._io?.disconnect(); document.removeEventListener('visibilitychange', this._vh); this._sc?.stop(); this._unfc(); this._closeDlg(); this._built = false; }
  get T() { const l = this._c.language; return TXT[l === 'auto' || !TXT[l] ? (this._loc.startsWith('it') ? 'it' : 'en') : l]; }
  get _loc() { return this._hass?.locale?.language || this._hass?.language || 'en'; }
  get _wx() { const S = this._hass.states; return this._c.show_weather === false && !this._c.weather ? '' : this._c.weather || Object.keys(S).find(e => dom(e) === 'weather' && live(S[e])) || ''; }
  _watch() { const c = this._c; return [c.entity, this._wx, 'sun.sun', c.wind_sensor, c.gust_sensor, c.rain_sensor, c.temperature_sensor, c.lux_sensor, c.light, ...this._extra().flatMap(x => [x.id, x.hum]), ...this._autos().map(a => a.id)].filter(Boolean); }
  _st(id) { return id ? this._hass.states[id] : undefined; }
  _fmt(e) { return !live(e) ? '–' : this._hass.formatEntityState ? this._hass.formatEntityState(e) : e.state + (e.attributes.unit_of_measurement ? ' ' + e.attributes.unit_of_measurement : ''); }
  _n(v, d = 0) { return v === null || v === undefined ? '–' : v.toLocaleString(this._loc, { maximumFractionDigits: d }); }
  _data() {
    const c = this._c, e = this._st(c.entity), a = e ? e.attributes : {}, w = this._st(this._wx), wa = w ? w.attributes : {}, d = { e, w, wa }, T = this.T, f = a.supported_features || 0;
    let raw = num(a.current_position); d.track = raw !== null; if (raw === null) raw = e && e.state === 'closed' ? 0 : 100; d.pos = clamp((c.invert ? 100 - raw : raw) / 100, 0, 1);
    d.canPos = !!(f & 4); d.canStop = !!(f & 8); const dir = e && e.state === 'opening' ? 1 : e && e.state === 'closing' ? -1 : 0; d.moving = c.invert ? -dir : dir;
    const p = this._pend.go; if (p) { if (d.moving) p.seen = 1; if (Date.now() > p.t || (p.seen && !d.moving) || (!d.track && dir)) delete this._pend.go; else if (p.dir && !d.moving) d.moving = p.dir; else if (p.pos !== undefined && Math.abs(d.pos - p.pos) < .03) delete this._pend.go; }
    d.off = !e || !live(e); const pc = Math.round(d.pos * 100); d.label = d.off ? T.offline : d.moving > 0 ? T.opening : d.moving < 0 ? T.closing : pc <= 1 ? T.closed : pc >= 99 ? T.open : `${T.at} ${pc}%`;
    const ws = this._st(c.wind_sensor), gs = this._st(c.gust_sensor), rs = this._st(c.rain_sensor), ts = this._st(c.temperature_sensor);
    d.windU = ws ? ws.attributes.unit_of_measurement || 'km/h' : wa.wind_speed_unit || 'km/h'; d.wind = ws ? num(ws.state) : num(wa.wind_speed); d.gust = gs ? num(gs.state) : ws ? null : num(wa.wind_gust_speed); d.gustU = gs ? gs.attributes.unit_of_measurement || d.windU : d.windU;
    const kf = u => KMH[u] || 1; d.kmh = Math.max(d.wind === null ? 0 : d.wind * kf(d.windU), d.gust === null ? 0 : d.gust * kf(d.gustU)); d.limit = num(c.wind_limit) || 28; d.windy = d.kmh >= d.limit;
    const cond = w && live(w) ? w.state : ''; d.cond = cond; d.wet = live(rs) ? (dom(c.rain_sensor) === 'binary_sensor' ? rs.state === 'on' : num(rs.state) > 0) : RAIN.includes(cond) && cond !== 'exceptional';
    d.snow = /snow|hail/.test(cond) && (d.wet || !live(rs)); d.rainL = d.wet && !d.snow ? (/pouring|lightning-rainy/.test(cond) ? 2 : 1) : 0; const sun = this._st('sun.sun'); d.night = sun ? sun.state === 'below_horizon' : cond === 'clear-night';
    d.cloud = d.wet ? 1 : { cloudy: .85, fog: .9, partlycloudy: .5, windy: .3, 'windy-variant': .6, lightning: 1 }[cond] ?? .1; d.temp = ts ? num(ts.state) : num(wa.temperature); d.tempU = ts ? ts.attributes.unit_of_measurement || '°C' : wa.temperature_unit || '°C'; return d;
  }
  _extra() {
    const x = this._c.extra, S = this._hass ? this._hass.states : {};
    return (Array.isArray(x) ? x : x ? [x] : []).map(i => typeof i === 'string' ? { entity: i } : i).filter(i => i && i.entity).map(i => { const e = S[i.entity], a = e ? e.attributes : {}, dc = /^°[CF]$/.test(a.unit_of_measurement || '') ? 'temperature' : a.device_class; const D = { temperature: ['mdi:thermometer', '#ffa040'], humidity: ['mdi:water-percent', '#4fb0ff'], wind_speed: ['mdi:weather-windy', '#8fd3ff'], illuminance: ['mdi:brightness-5', '#ffd34b'], precipitation: ['mdi:weather-rainy', '#4fb0ff'], precipitation_intensity: ['mdi:weather-rainy', '#4fb0ff'], battery: ['mdi:battery', '#6ddc8b'] }[dc] || ['mdi:information-outline', 'var(--ac)']; return { id: i.entity, hum: i.humidity || '', e, icon: i.icon || a.icon || D[0], col: D[1], name: i.name || a.friendly_name || i.entity }; });
  }

  /* ── Comandi / Commands ── */
  async _call(domain, service, data) { try { await this._hass.callService(domain, service, data); } catch (e) { this._pend = {}; this._msg = this.T.failed; this._render(); clearTimeout(this._mt); this._mt = setTimeout(() => { this._msg = ''; this._render(); }, 5000); } }
  _go(dir, pos) {
    const id = this._c.entity, inv = this._c.invert; if (pos !== undefined) { this._call('cover', 'set_cover_position', { entity_id: id, position: Math.round(inv ? 100 - pos : pos) }); this._pend.go = { pos: pos / 100, t: Date.now() + 4000 }; }
    else { this._pend.go = { dir, t: Date.now() + 4000 }; this._call('cover', (dir > 0) !== !!inv ? 'open_cover' : 'close_cover', { entity_id: id }); } clearTimeout(this._gt); this._gt = setTimeout(() => this._render(), 4100); this._render();
  }
  _more(id) { if (!id) return; this._closeDlg(); this.dispatchEvent(new CustomEvent('hass-more-info', { bubbles: true, composed: true, detail: { entityId: id } })); }
  _act(x, v) {
    const d = this._data(), f = this._f, risk = this._c.confirm !== false && (d.windy || d.wet);
    if (x === 'tab') { this._tab = v; this._ask = null; this._f = null; this._note = ''; if (v === 'auto') { this._relT = 0; this._related(); } this._openDlg(); }
    else if (x === 'close') this._closeDlg();
    else if (x === 'ext') { if (risk) { this._ask = { k: 'open' }; this._openDlg(); } else this._go(1); }
    else if (x === 'ret') this._go(-1);
    else if (x === 'stop') { delete this._pend.go; this._call('cover', 'stop_cover', { entity_id: this._c.entity }); }
    else if (x === 'pos') { if (risk && +v / 100 > d.pos + .02) { this._ask = { k: 'open', pos: +v }; this._openDlg(); } else this._go(0, +v); }
    else if (x === 'led') { const e = this._st(this._c.light); if (e) this._call(dom(e.entity_id), e.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: e.entity_id }); }
    else if (x === 'yes') { const a = this._ask; this._ask = null; if (a.k === 'del') this._delAuto(f && f.uid); else { a.pos !== undefined ? this._go(0, a.pos) : this._go(1); if (!this._tab) this._closeDlg(); else this._sheet(true); } }
    else if (x === 'no') { this._ask = null; if (this._tab) this._sheet(true); else this._closeDlg(); this._render(); }
    else if (x === 'more') this._more(v);
    else if (x === 'anim') this._animSet(v || '');
    else if (x === 'anew') { if (this._tab !== 'auto') { this._tab = 'auto'; this._openDlg(); } this._note = ''; this._f = this._blank(v); this._sheet(true); }
    else if (x === 'aedit') { this._note = ''; if (this._tab !== 'auto') { this._tab = 'auto'; this._openDlg(); } this._editAuto(v); }
    else if (x === 'aopen') { this._closeDlg(); history.pushState(null, '', `/config/automation/edit/${encodeURIComponent(v)}`); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } })); }
    else if (x === 'atog') { const e = this._st(v); if (e) this._call('automation', e.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: v }); }
    else if (!f) return;
    else if (x === 'adel') { this._ask = { k: 'del' }; this._sheet(true); }
    else if (x === 'fcancel') { this._f = null; this._sheet(true); }
    else if (x === 'fsave') this._saveAuto();
    else if (x === 'fday') { const y = f.days, i = y.indexOf(v); i < 0 ? y.push(v) : y.splice(i, 1); y.sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b)); this._sheet(true); }
    else if (x === 'fnum') { const [k, s] = v.split('|'); f[k] = +clamp(f[k] + +s, k === 'lux' ? 1000 : k === 'cold' ? -20 : 1, k === 'lux' ? 150000 : 120).toFixed(1); this._sheet(true); }
  }

  /* ── Automazioni / Automations ── */
  get _slug() { return String(this._c.entity || 'x.awning').split('.')[1].toLowerCase().replace(/[^a-z0-9_]/g, '_'); }
  _autos() {
    if (!this._hass || this._c.show_auto === false) return []; const pre = 'awning_plus_' + this._slug + '__', S = this._hass.states, out = [];
    for (const id in S) if (id.startsWith('automation.')) { const u = String(S[id].attributes.id || ''), own = u.startsWith(pre); if (own || (this._rel || []).includes(id)) out.push({ id, uid: u, own, kind: own ? u.slice(pre.length).split('_')[0] : '', on: S[id].state === 'on', dead: S[id].state === 'unavailable', name: S[id].attributes.friendly_name || id }); }
    return out.sort((a, b) => b.own - a.own || a.kind.localeCompare(b.kind) || a.name.localeCompare(b.name));
  }
  async _related() { if (!this._hass?.callWS || this._c.show_auto === false || !this._c.entity || Date.now() - (this._relT || 0) < 60000) return; this._relT = Date.now(); try { const n = ((await this._hass.callWS({ type: 'search/related', item_type: 'entity', item_id: this._c.entity })).automation || []).sort(); if (n.join() !== (this._rel || []).join()) { this._rel = n; this._render(); } } catch (e) { /* non disponibile / not available */ } }
  _src() {
    const c = this._c, W = this._wx, g = c.gust_sensor, s = {}; s.wind = c.wind_sensor || g ? [c.wind_sensor, g].filter(Boolean).map(entity_id => ({ entity_id })) : W ? [{ entity_id: W, attribute: 'wind_speed' }] : [];
    s.windW = !(c.wind_sensor || g) && !!W; s.temp = c.temperature_sensor ? { entity_id: c.temperature_sensor } : W ? { entity_id: W, attribute: 'temperature' } : null; s.lux = c.lux_sensor || ''; s.rain = c.rain_sensor || ''; s.W = W; return s;
  }
  _blank(kind) {
    const d = this._data(), s = this._src(), k = KMH[d.windU] || 1, lim = Math.round(d.limit / k), T0 = d.tempU === '°F';
    if (kind === 'prot') return { kind, uid: null, useWind: !!s.wind.length, wind: lim, useRain: !!(s.rain || s.W), useCold: false, cold: T0 ? 37 : 3, useSunset: false, useLost: !!s.wind.length };
    if (kind === 'sun') return { kind, uid: null, useTemp: !!s.temp, temp: T0 ? 77 : 25, useSky: !!s.W && !s.lux, useLux: !!s.lux, lux: 40000, from: '10:00', to: '19:00', useWind: !!s.wind.length, wind: Math.round(lim * .7), useBack: true, pos: 100 };
    return { kind: 'time', uid: null, useOn: true, on: '10:00', useOff: true, off: '20:00', days: [...DAYS], safe: !!(s.wind.length || s.rain || s.W), pos: 100 };
  }
  _toAuto(f) {
    const c = this._c, s = this._src(), T = this.T, id = c.entity, tg = { entity_id: id }, U = this._data().windU, tU = this._data().tempU, ret = { action: `cover.${c.invert ? 'open' : 'close'}_cover`, target: tg };
    const ext = this._data().canPos && f.pos < 100 ? { action: 'cover.set_cover_position', target: tg, data: { position: c.invert ? 100 - f.pos : f.pos } } : { action: `cover.${c.invert ? 'close' : 'open'}_cover`, target: tg };
    const wet = []; if (s.rain) wet.push(dom(s.rain) === 'binary_sensor' ? { condition: 'state', entity_id: s.rain, state: 'on' } : { condition: 'numeric_state', entity_id: s.rain, above: 0 }); if (s.W) wet.push({ condition: 'state', entity_id: s.W, state: RAIN });
    const strong = v => s.wind.map(w => ({ condition: 'numeric_state', ...w, above: v })), calm = v => s.wind.map(w => ({ condition: 'numeric_state', ...w, below: v })), dry = wet.length ? [{ condition: 'not', conditions: wet }] : [], wasOut = { condition: 'not', conditions: [{ condition: 'state', entity_id: id, state: c.invert ? 'open' : 'closed' }] };
    const nm = c.name || this._st(id)?.attributes.friendly_name || 'Awning', tr = [], act = []; let al = '';
    if (f.kind === 'prot') {
      const any = [], bits = [];
      if (f.useWind && s.wind.length) { s.wind.forEach(w => tr.push({ trigger: 'numeric_state', ...w, above: f.wind, id: 'wind' })); tr.push({ trigger: 'state', entity_id: id, to: ['open', 'closed'], id: 'moved' }); any.push(...strong(f.wind)); bits.push(`${T.wind.toLowerCase()} > ${f.wind} ${U}`); }
      if (f.useRain && wet.length) { if (s.rain) tr.push(dom(s.rain) === 'binary_sensor' ? { trigger: 'state', entity_id: s.rain, to: 'on', id: 'rain' } : { trigger: 'numeric_state', entity_id: s.rain, above: 0, id: 'rain' }); if (s.W) tr.push({ trigger: 'state', entity_id: s.W, to: RAIN, id: 'rain' }); any.push({ condition: 'and', conditions: [{ condition: 'not', conditions: [{ condition: 'trigger', id: 'moved' }] }, { condition: 'or', conditions: wet }] }); bits.push(T.rain.toLowerCase()); }
      if (f.useCold && s.temp) { tr.push({ trigger: 'numeric_state', ...s.temp, below: f.cold, id: 'cold' }); any.push({ condition: 'trigger', id: 'cold' }); bits.push(`< ${f.cold}${tU}`); }
      if (f.useSunset) { tr.push({ trigger: 'sun', event: 'sunset', id: 'sunset' }); any.push({ condition: 'trigger', id: 'sunset' }); bits.push('🌇'); }
      if (f.useLost && s.wind.length) { tr.push({ trigger: 'state', entity_id: s.wind.map(w => w.entity_id), to: ['unavailable', 'unknown'], for: '00:10:00', id: 'lost' }); any.push({ condition: 'trigger', id: 'lost' }); }
      if (tr.length) tr.push({ trigger: 'homeassistant', event: 'start', id: 'start' }); act.push({ if: [{ condition: 'or', conditions: any }], then: [ret] }); al = `🛡️ ${bits.join(', ')}`;
    } else if (f.kind === 'sun') {
      const need = [{ condition: 'time', after: f.from + ':00', before: f.to + ':00' }], clear = ['sunny', 'partlycloudy'], bits = [], end = [];
      if (f.useTemp && s.temp) { tr.push({ trigger: 'numeric_state', ...s.temp, above: f.temp, for: '00:05:00', id: 'sun' }); need.push({ condition: 'numeric_state', ...s.temp, above: f.temp }); end.push({ trigger: 'numeric_state', ...s.temp, below: +(f.temp - 2).toFixed(1), for: '00:20:00', id: 'back' }); bits.push(`> ${f.temp}${tU}`); }
      if (f.useSky && s.W) { tr.push({ trigger: 'state', entity_id: s.W, to: clear, for: '00:05:00', id: 'sun' }); need.push({ condition: 'state', entity_id: s.W, state: clear }); end.push({ trigger: 'state', entity_id: s.W, from: clear, to: ['cloudy', 'fog', 'windy-variant', 'clear-night'], for: '00:30:00', id: 'back' }); }
      if (f.useLux && s.lux) { tr.push({ trigger: 'numeric_state', entity_id: s.lux, above: f.lux, for: '00:05:00', id: 'sun' }); need.push({ condition: 'numeric_state', entity_id: s.lux, above: f.lux }); end.push({ trigger: 'numeric_state', entity_id: s.lux, below: Math.round(f.lux * .5), for: '00:30:00', id: 'back' }); bits.push(`${f.lux} lx`); }
      tr.push({ trigger: 'time', at: f.from + ':00', id: 'sun' }); if (f.useWind && s.wind.length) { need.push(...calm(f.wind)); s.wind.forEach(w => tr.push({ trigger: 'numeric_state', ...w, below: f.wind, for: '00:30:00', id: 'sun' })); } need.push(...dry);
      const ch = [{ conditions: [{ condition: 'trigger', id: 'sun' }, ...need], sequence: [ext] }]; if (f.useBack) { tr.push(...end, { trigger: 'time', at: f.to + ':00', id: 'back' }); ch.push({ conditions: [{ condition: 'trigger', id: 'back' }, wasOut], sequence: [ret] }); } act.push({ choose: ch }); al = `☀️ ${bits.join(', ')} · ${f.from}–${f.to}`;
    } else {
      const ch = [], sh = k => f.days.map(d => DAYS[(DAYS.indexOf(d) + k) % 7]).sort((a, b) => DAYS.indexOf(a) - DAYS.indexOf(b)); if (f.useOn) { tr.push({ trigger: 'time', at: f.on + ':00', id: 'on' }); ch.push({ conditions: [{ condition: 'trigger', id: 'on' }, { condition: 'time', weekday: f.days }, ...(f.safe ? [...calm(Math.round(this._data().limit / (KMH[U] || 1))), ...dry] : [])], sequence: [ext] }); }
      if (f.useOff) { tr.push({ trigger: 'time', at: f.off + ':00', id: 'off' }); ch.push({ conditions: [{ condition: 'trigger', id: 'off' }, { condition: 'time', weekday: f.useOn && f.off < f.on ? sh(1) : f.days }], sequence: [ret] }); } act.push({ choose: ch }); al = `🕒 ${f.useOn ? f.on : ''}${f.useOn && f.useOff ? ' → ' : ''}${f.useOff ? '✕ ' + f.off : ''} · ${this._dayTxt(f.days)}`;
    }
    const keep = { ...f }; for (const k of ['uid', 'err', 'busy']) delete keep[k]; return { alias: `${nm} · ${al}`, description: T.desc2, variables: { awning_plus: keep }, triggers: tr, conditions: [], actions: act, mode: 'queued' };
  }
  _dayTxt(days) { const x = DAYS.map((d, i) => days.includes(d) ? i : -1).filter(i => i >= 0), n = i => new Date(2024, 0, 1 + i).toLocaleDateString(this._loc, { weekday: 'short' }).replace('.', ''); return x.length === 7 ? this.T.every : x.length > 2 && x[x.length - 1] - x[0] === x.length - 1 ? `${n(x[0])}–${n(x[x.length - 1])}` : x.map(n).join(' '); }
  async _editAuto(uid) {
    const can = x => Array.isArray(x) ? x.map(can) : x && typeof x === 'object' ? Object.keys(x).sort().reduce((o, k) => (o[k] = can(x[k]), o), {}) : x, same = (a, b) => JSON.stringify(can([a.triggers, a.actions])) === JSON.stringify(can([b.triggers, b.actions]));
    try { const a = await this._hass.callApi('GET', `config/automation/config/${encodeURIComponent(uid)}`), f = a.variables && a.variables.awning_plus; if (!f || !['prot', 'sun', 'time'].includes(f.kind)) this._note = this.T.custom; else { const g = { ...this._blank(f.kind), ...JSON.parse(JSON.stringify(f)), uid }; /* se i sensori della card sono cambiati si può comunque risalvare */ if (!same(this._toAuto(g), a) && a.description !== this.T.desc2) this._note = this.T.custom; else this._f = g; } } catch (e) { this._note = this.T.failed; } this._sheet(true);
  }
  async _saveAuto() {
    const f = this._f, T = this.T; if (!f || f.busy) return; const tm = x => /^\d\d:\d\d$/.test(x); f.err = '';
    if (f.kind === 'prot' && !(f.useWind || f.useRain || f.useCold || f.useSunset)) f.err = T.needOne; if (f.kind === 'sun' && !(f.useTemp || f.useSky || f.useLux)) f.err = T.needSrc; if (f.kind === 'sun' && (!tm(f.from) || !tm(f.to) || f.from >= f.to)) f.err = T.needTime; if (f.kind === 'time' && ((!f.useOn && !f.useOff) || !f.days.length || (f.useOn && !tm(f.on)) || (f.useOff && !tm(f.off)) || (f.useOn && f.useOff && f.on === f.off))) f.err = T.needTime;
    if (!f.err) { f.busy = true; try { await this._hass.callApi('POST', `config/automation/config/${f.uid || `awning_plus_${this._slug}__${f.kind}_${Date.now()}`}`, this._toAuto(f)); this._f = null; this._relT = 0; } catch (e) { f.err = T.failed + (e?.body?.message ? ': ' + e.body.message : ''); } f.busy = false; } this._sheet(true);
  }
  async _delAuto(uid) { try { await this._hass.callApi('DELETE', `config/automation/config/${encodeURIComponent(uid)}`); this._f = null; } catch (e) { this._note = this.T.failed; } this._sheet(true); }
  get _adm() { return this._hass.user?.is_admin !== false && !!this._hass.callApi; }
  _autoRow(a) { const ic = { prot: 'shield-check', sun: 'white-balance-sunny', time: 'clock-outline' }[a.kind] || 'robot', adm = this._adm, act = a.own && adm ? 'aedit' : adm && a.uid ? 'aopen' : 'more'; return `<div class="au"><button class="aun" data-a="${act}" data-v="${esc(act === 'more' ? a.id : a.uid)}"><ha-icon icon="mdi:${ic}"></ha-icon><span>${esc(a.own ? a.name.split(' · ').slice(1).join(' · ').replace(/^(🛡️|☀️|🕒) /u, '') || a.name : a.name)}</span></button><button class="sw ${a.on ? 'on' : ''}" role="switch" aria-checked="${a.on}" aria-label="${esc(a.name)}" data-a="atog" data-v="${esc(a.id)}" ${a.dead ? 'disabled' : ''}><i></i></button></div>`; }
  _form(d) {
    const T = this.T, f = this._f, s = this._src(), ck = (k, t, dis) => `<label class="ck"><input type="checkbox" data-f="${k}" ${f[k] ? 'checked' : ''} ${dis ? 'disabled' : ''}><span>${t}</span></label>`, nu = (k, st, u) => `<div class="mini"><button data-a="fnum" data-v="${k}|-${st}" aria-label="−">−</button><b>${this._n(f[k], 1)}<small> ${esc(u)}</small></b><button data-a="fnum" data-v="${k}|${st}" aria-label="+">+</button></div>`, row = (a, b = '') => `<div class="fr">${a}${b}</div>`, tm = (k, l, on = true) => `<input type="time" data-f="${k}" aria-label="${l}" value="${f[k]}" ${on ? '' : 'disabled'}>`;
    const ws = Math.max(1, Math.round(2 / (KMH[d.windU] || 1))), pos = d.canPos ? `<div class="cap" style="margin-top:12px">${T.sPos}&nbsp;<output>${f.pos}%</output><input type="range" data-f="pos" min="10" max="100" step="5" value="${f.pos}" aria-label="${T.sPos}"></div>` : ''; let b = '';
    if (f.kind === 'prot') { b = s.wind.length ? row(ck('useWind', T.wAbove), f.useWind ? nu('wind', ws, d.windU) : '') + (f.useWind ? `<div class="nt">${T.windClass}</div>${s.windW ? `<div class="warn">⚠️ ${T.windSrcW}</div>` : ''}` : '') + row(ck('useLost', T.wLost)) : `<div class="warn">⚠️ ${T.noWind}</div>`; if (s.rain || s.W) b += row(ck('useRain', T.wRain)); if (s.temp) b += row(ck('useCold', T.wCold), f.useCold ? nu('cold', 1, d.tempU) : ''); b += row(ck('useSunset', T.wSunset)); }
    else if (f.kind === 'sun') { if (s.temp) b += row(ck('useTemp', T.sTemp), f.useTemp ? nu('temp', 1, d.tempU) : ''); if (s.W) b += row(ck('useSky', T.sSky)); if (s.lux) b += row(ck('useLux', T.sLux), f.useLux ? nu('lux', 5000, 'lx') : ''); if (!s.temp && !s.W && !s.lux) b += `<div class="warn">⚠️ ${T.needSrc}</div>`; b += row(`<span>${T.sFrom}</span>`, tm('from', T.sFrom)) + row(`<span>${T.sTo}</span>`, tm('to', T.sTo)); if (s.wind.length) b += row(ck('useWind', T.sWind), f.useWind ? nu('wind', ws, d.windU) : ''); b += row(ck('useBack', T.sBack)) + pos; }
    else { b = row(ck('useOn', T.onAt), tm('on', T.onAt, f.useOn)) + row(ck('useOff', T.offAt), tm('off', T.offAt, f.useOff)) + `<div class="cap" style="margin-top:12px">${T.days}</div><div class="seg">${DAYS.map((x, i) => `<button data-a="fday" data-v="${x}" class="${f.days.includes(x) ? 'on' : ''}" aria-pressed="${f.days.includes(x)}">${new Date(2024, 0, 1 + i).toLocaleDateString(this._loc, { weekday: 'short' }).slice(0, 3)}</button>`).join('')}</div>`; if (s.wind.length || s.rain || s.W) b += row(ck('safe', T.safe)); b += pos; }
    if (f.kind !== 'prot' && !this._autos().some(a => a.kind === 'prot' && a.on)) b += `<div class="warn">⚠️ ${T.noProt}</div>`;
    return `<div style="font-size:16px;font-weight:700;margin-bottom:6px">${T[f.kind]}</div>${b}${f.err ? `<div class="toast" style="margin-top:10px">⚠️ ${esc(f.err)}</div>` : ''}<div class="btns" style="margin-top:16px"><button class="bt" data-a="fcancel">${T.cancel}</button>${f.uid ? `<button class="bt" data-a="adel"><ha-icon icon="mdi:delete-outline"></ha-icon>${T.del}</button>` : ''}<button class="bt on" data-a="fsave">${T.save}</button></div>`;
  }
  _autoTab(d) {
    if (this._f) return this._form(d); const T = this.T, all = this._autos(), own = all.filter(a => a.own), oth = all.filter(a => !a.own); let b = own.some(a => a.kind === 'prot' && a.on) ? '' : `<div class="warn">⚠️ ${T.noProt}</div>`;
    b += own.map(a => this._autoRow(a)).join('') || `<div class="sub" style="margin:8px 0">${T.noneOwn}</div>`; if (oth.length) b += `<div class="cap" style="margin-top:14px">${T.others}</div>${oth.map(a => this._autoRow(a)).join('')}`; if (this._note) b += `<div class="toast" style="margin-top:10px">${esc(this._note)}</div>`;
    return b + (this._adm ? [['prot', 'shield-plus-outline'], ['sun', 'white-balance-sunny'], ['time', 'clock-plus-outline']].map(([k, i]) => `<button class="add" data-a="anew" data-v="${k}"><ha-icon icon="mdi:${i}"></ha-icon><span><b>${T[k]}</b><span>${T[k + 'D']}</span></span><ha-icon icon="mdi:plus"></ha-icon></button>`).join('') : `<div class="sub" style="margin-top:12px">${T.admin}</div>`) + `<div class="sub" style="margin:12px 0 0;font-size:12px">${T.note}</div>`;
  }

  /* ── Previsioni / Forecast ── */
  _unfc() { if (this._fu) { Promise.resolve(this._fu).then(u => u && u()).catch(() => 0); this._fu = null; } this._fid = null; }
  _forecast() {
    const W = this._wx, h = this._hass, e = this._st(W); if (!W || this._fid === W || !h.connection?.subscribeMessage) return; this._unfc(); this._fid = W; if (!((e?.attributes.supported_features || 0) & 2)) { this._fc = []; return; }
    try { this._fu = h.connection.subscribeMessage(m => { this._fc = m.forecast || []; this._render(); }, { type: 'weather/subscribe_forecast', forecast_type: 'hourly', entity_id: W }); Promise.resolve(this._fu).catch(() => { this._fu = null; }); } catch (x) { this._fu = null; }
  }
  _wxBox(d, full) {
    if (!d.w || this._c.show_weather === false) return ''; const T = this.T, k = KMH[d.wa.wind_speed_unit] || 1, fc = (this._fc || []).filter(f => new Date(f.datetime) > Date.now() - 36e5).slice(0, full ? 12 : 6);
    return `<button class="wx" data-a="${full ? 'more' : 'tab'}" data-v="${full ? esc(this._wx) : 'wx'}"><ha-icon icon="mdi:${WICON[d.cond] || 'weather-cloudy'}"></ha-icon><div style="flex:1"><b>${this._n(d.temp, 1)}${esc(d.tempU)}</b><span>${esc(this._fmt(d.w))}</span></div><div style="text-align:right"><b style="font-size:18px;${d.windy ? 'color:#ff8f86' : ''}">${this._n(d.wind, 1)} <small>${esc(d.windU)}</small></b><span>${T.wind}</span></div></button>` + (fc.length ? `<div class="fc">${fc.map(f => `<div>${new Date(f.datetime).toLocaleTimeString(this._loc, { hour: '2-digit', minute: '2-digit' })}<br><ha-icon icon="mdi:${WICON[f.condition] || 'weather-cloudy'}"></ha-icon><b>${this._n(f.temperature)}°</b><span class="${(f.wind_speed || 0) * k >= d.limit ? 'hi' : ''}">${this._n(f.wind_speed)} ${esc(d.wa.wind_speed_unit || '')}</span></div>`).join('')}</div>` : '');
  }
  _sens(d) {
    const c = this._c, T = this.T, o = [], add = (id, icon, col, name) => { const e = this._st(id); if (e) o.push({ id, e, icon, col, name, hum: '' }); }; add(c.wind_sensor, 'mdi:weather-windy', d.windy ? '#ff8f86' : '#8fd3ff', T.wind); add(c.gust_sensor, 'mdi:weather-windy-variant', '#8fd3ff', T.gust);
    if (this._st(c.rain_sensor)) o.push({ id: c.rain_sensor, e: this._st(c.rain_sensor), icon: 'mdi:weather-rainy', col: '#4fb0ff', name: T.rain, hum: '', txt: dom(c.rain_sensor) === 'binary_sensor' && live(this._st(c.rain_sensor)) ? (d.wet ? T.raining : T.dry) : '' }); add(c.temperature_sensor, 'mdi:thermometer', '#ffa040', T.temp); add(c.lux_sensor, 'mdi:brightness-5', '#ffd34b', T.lux); return [...o, ...this._extra()];
  }
  _tiles(d) { const x = this._sens(d); return x.length ? `<div class="box"><div class="cap"><ha-icon icon="mdi:home-thermometer-outline"></ha-icon>${esc(this._c.extra_title || this.T.sensors)}</div><div class="tls">${x.map(i => { const h = this._st(i.hum); return `<div class="tl"><button data-a="more" data-v="${esc(i.id)}"><span class="tn"><ha-icon icon="${esc(i.icon)}" style="color:${i.col}"></ha-icon><span>${esc(i.name)}</span></span><b>${esc(i.txt || this._fmt(i.e))}</b></button>${h ? `<button class="hm" data-a="more" data-v="${esc(i.hum)}"><ha-icon icon="mdi:water-percent"></ha-icon>${esc(this._fmt(h))}</button>` : ''}</div>`; }).join('')}</div></div>` : ''; }

  /* ── Interfaccia / UI ── */
  /* full | light | off: scelta del dispositivo, poi della card / device choice first, then card option */
  _anim() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return 'off'; const v = this._animDev(), a = this._c.animations; return v || (a === false || a === 'off' ? 'off' : a === 'light' ? 'light' : 'full');
  }
  _animDev() { if (this._av === undefined) { try { this._av = localStorage.getItem('awning_plus_anim') || ''; } catch (e) { this._av = ''; } } return ['full', 'light', 'off'].includes(this._av) ? this._av : ''; }
  _animSet(v) { this._av = v; try { v ? localStorage.setItem('awning_plus_anim', v) : localStorage.removeItem('awning_plus_anim'); } catch (e) { /* memoria non disponibile / storage unavailable */ } this._render(); }
  _animBox() { const T = this.T, v = this._animDev(); return `<div class="cap" style="margin-top:16px"><ha-icon icon="mdi:animation-play"></ha-icon>${T.aTitle}</div><div class="seg">${[['', T.aAuto], ['full', T.aFull], ['light', T.aLight], ['off', T.aOff]].map(([k, n]) => `<button data-a="anim" data-v="${k}" style="font-size:13px" class="${k === v ? 'on' : ''}">${n}</button>`).join('')}</div><div class="sub" style="margin:8px 0 0;font-size:12px">${T.aNote}</div>`; }
  _build() {
    const c = this._c, T = this.T; this.shadowRoot.innerHTML = `<style>${CSS}</style><ha-card class="bg-dark"><div class="head"><div class="nm"></div><button class="pill" data-a="tab" data-v="info"><i></i><span></span></button></div><div class="main"><div class="stagew"><div class="scene" data-a="tab" data-v="cmd" role="button" tabindex="0" aria-label="${T.cmd}"><canvas></canvas><div class="pct"><small>${T.pos}</small><span class="pl"></span></div><div class="ovr"></div></div></div><div class="panel"></div></div></ha-card><dialog><div class="sheet"></div></dialog>`;
    const R = this.shadowRoot; hex(c.accent_color) ? this.style.setProperty('--ac', hex(c.accent_color)) : this.style.removeProperty('--ac'); const old = this._sc && this._sc.p; this._sc?.stop(); this._sc = makeScene(R.querySelector('canvas')); if (typeof old === 'number') this._sc.setp(old);
    this._sc.onpos = p => { const x = R.querySelector('.pl'); if (x) x.textContent = Math.round(p * 100) + '%'; }; R.querySelector('dialog').onclose = () => { this._tab = null; this._ask = null; this._f = null; this._note = ''; this._drag = false; }; R.querySelector('.scene').onkeydown = e => { if (e.key === 'Enter') this._act('tab', 'cmd'); }; this._built = true; this._cw = 0; this._fit();
  }
  _fit() { const R = this.shadowRoot, card = R.querySelector('ha-card'), s = R.querySelector('.scene'); if (!card || !s) return; card.classList.toggle('hz', this._c.controls !== 'none' && this.clientWidth >= 620); const w = Math.round(s.clientWidth); if (w && w !== this._cw) { this._cw = w; this._sc.size(w); } }
  _btns(d) { const T = this.T, c = this._c, l = this._st(c.light); return `<div class="three"><button class="bt ${d.moving > 0 ? 'on' : ''}" data-a="ext" ${d.off || (!d.moving && d.track && d.pos > .995) ? 'disabled' : ''}><ha-icon icon="mdi:arrow-expand-down"></ha-icon>${T.ext}</button><button class="bt" data-a="stop" ${d.off || !d.canStop ? 'disabled' : ''}><ha-icon icon="mdi:stop"></ha-icon>${T.stop}</button><button class="bt ${d.moving < 0 ? 'on' : ''}" data-a="ret" ${d.off ? 'disabled' : ''}><ha-icon icon="mdi:arrow-collapse-up"></ha-icon>${T.ret}</button></div>${l ? `<button class="bt ${l.state === 'on' ? 'on' : ''}" data-a="led"><ha-icon icon="mdi:led-strip-variant"></ha-icon>${T.led}</button>` : ''}`; }
  _slider(d) { return d.canPos ? `<div class="box"><div class="row"><span class="cap"><ha-icon icon="mdi:storefront-outline"></ha-icon>${this.T.pos}</span><b class="pv">${Math.round(d.pos * 100)}%</b></div><input type="range" min="0" max="100" step="1" value="${Math.round(d.pos * 100)}" aria-label="${this.T.pos}" ${d.off ? 'disabled' : ''}><div class="seg" style="margin-top:2px">${[0, 25, 50, 75, 100].map(p => `<button data-a="pos" data-v="${p}" class="${Math.abs(d.pos * 100 - p) < 1.5 ? 'on' : ''}">${p}%</button>`).join('')}</div></div>` : ''; }
  _render() {
    const c = this._c, h = this._hass; if (!c || !h) return; const T = this.T, R = this.shadowRoot, bad = !c.entity ? T.noEntity : !h.states[c.entity] ? `${T.notFound}: ${c.entity}` : ''; if (bad) { this._sc?.stop(); R.innerHTML = `<style>${CSS}</style><ha-card class="bg-theme"><div class="msg">⛱️ ${esc(bad)}</div></ha-card>`; this._built = false; return; }
    if (!this._built) this._build(); const d = this._data(), $ = s => R.querySelector(s), card = $('ha-card'); $('.nm').textContent = c.name ?? (d.e.attributes.friendly_name || ''); $('.pill span').textContent = d.label; card.style.setProperty('--pc', d.off ? '#aab2c0' : d.moving ? '#ffd166' : d.pos > .01 ? '#8ee6b0' : '#c5ccd8'); card.classList.toggle('busy', !!d.moving); card.classList.toggle('noan', this._anim() !== 'full');
    const am = this._anim(), m = new Date(), md = (m.getMonth() + 1) * 100 + m.getDate();
    this._sc.set({ c1: hex(c.color1, DEF.color1), c2: hex(c.color2, DEF.color2), c3: hex(c.color3), stripes: c.stripes, pattern: c.pattern, count: +c.stripe_count || 22, valance: c.valance, vh: clamp(+c.valance_height || 0, 0, 60), vcol: hex(c.valance_color), frame: hex(c.frame_color, DEF.frame_color), wall: hex(c.wall_color, DEF.wall_color), floor: hex(c.floor_color, DEF.floor_color), door: hex(c.door_color, DEF.door_color), showDoor: c.show_door !== false, view: c.view, mirror: !!c.mirror, scene: c.scene, w: clamp(+c.width_m || 4, 1.5, 8), d: clamp(+c.depth_m || 3, .8, 4.5), lights: c.decoration === 'party' || (c.decoration === 'christmas' && (md >= 1208 || md <= 106)), led: this._st(c.light)?.state === 'on', anim: am !== 'off', light: am === 'light', showWind: c.show_wind !== false, showRain: c.show_rain !== false, wind: d.kmh, rain: d.rainL, snow: d.snow, cloud: d.cloud, night: d.night, pos: d.pos, moving: d.moving, track: d.track, travel: +c.travel_time || 25 });
    let ov = ''; if (d.wind !== null) ov += `<button class="tag ${d.windy ? 'bad' : ''}" data-a="tab" data-v="wx"><ha-icon icon="mdi:weather-windy"></ha-icon>${this._n(d.wind, 1)} ${esc(d.windU)}</button>`; if (d.temp !== null) ov += `<button class="tag" data-a="tab" data-v="wx"><ha-icon icon="mdi:${WICON[d.cond] || 'thermometer'}"></ha-icon>${this._n(d.temp, 1)}${esc(d.tempU)}</button>`; if (d.wet) ov += `<button class="tag bad" data-a="tab" data-v="wx"><ha-icon icon="mdi:weather-pouring"></ha-icon>${T.raining}</button>`; this._html($('.ovr'), ov);
    let pn = ''; if (c.controls !== 'none') { pn = this._btns(d); if (c.controls === 'full') { if (c.show_slider !== false) pn += this._slider(d); const wb = this._wxBox(d); if (wb) pn += `<div class="box">${wb}</div>`; pn += this._tiles(d); }
      if (c.show_auto !== false) { const au = this._autos(), prot = au.some(a => a.kind === 'prot' && a.on); pn += c.controls === 'full' ? `<div class="box"><div class="row"><button class="cap" data-a="tab" data-v="auto"><ha-icon icon="mdi:robot"></ha-icon>${T.auto}</button><button class="rnd sm" data-a="tab" data-v="auto" aria-label="${T.add}"><ha-icon icon="mdi:plus"></ha-icon></button></div>${prot ? '' : `<button class="warn" style="display:block;text-align:left;width:100%;margin-bottom:0" data-a="${this._adm ? 'anew' : 'tab'}" data-v="${this._adm ? 'prot' : 'auto'}">⚠️ ${T.noProt}</button>`}${au.slice(0, 4).map(a => this._autoRow(a)).join('')}</div>` : `<button class="bt" data-a="tab" data-v="auto"><ha-icon icon="mdi:robot"></ha-icon>${T.auto}${au.length ? ` · ${au.filter(a => a.on).length} ${T.active}` : ''}</button>`; } if (this._msg) pn += `<div class="toast">⚠️ ${esc(this._msg)}</div>`; }
    if (!this._drag) this._html($('.panel'), pn); $('.panel').style.display = pn ? '' : 'none'; if ($('dialog').open && !this._drag) this._sheet(); this._related(); this._forecast(); this._fit();
  }
  _html(el, s) { if (el._h !== s) { el._h = s; el.innerHTML = s; } }
  _openDlg() { const g = this.shadowRoot.querySelector('dialog'); if (!g) return; this._sheet(true); if (!g.open) g.showModal(); }
  _closeDlg() { const g = this.shadowRoot.querySelector('dialog'); if (g && g.open) g.close(); }
  _sheet(force) {
    if (this._f && !force) return; const d = this._data(), T = this.T, el = this.shadowRoot.querySelector('.sheet'), c = this._c; if (!el) return;
    if (this._ask) { const del = this._ask.k === 'del', why = [d.windy ? `${T.windNow}: ${this._n(d.kmh)} km/h (${T.limit} ${d.limit})` : '', d.wet ? T.rainNow : ''].filter(Boolean).join('. '); return this._html(el, `<div class="ask"><ha-icon icon="mdi:${del ? 'delete-outline' : d.windy ? 'weather-windy' : 'weather-pouring'}" style="--mdc-icon-size:46px;color:var(--ac)"></ha-icon><h3>${del ? T.askDel : T.askOpen}</h3><p>${del ? T.delNote : esc(why) + '.'}</p><div class="btns"><button class="bt" data-a="no">${T.cancel}</button><button class="bt on" data-a="yes">${del ? T.del : T.openAny}</button></div></div>`); }
    const t = this._tab || 'cmd'; let b = ''; if (t === 'cmd') b = this._btns(d) + '<div style="height:10px"></div>' + this._slider(d); else if (t === 'wx') b = (this._wxBox(d, true) || '') + '<div style="height:12px"></div>' + this._tiles(d); else if (t === 'auto') b = this._autoTab(d);
    else b = `<button class="li" data-a="more" data-v="${esc(c.entity)}"><ha-icon icon="mdi:storefront-outline"></ha-icon><span>${esc(d.e.attributes.friendly_name || c.entity)}</span><b>${esc(d.label)}</b></button>` + this._sens(d).map(i => `<button class="li" data-a="more" data-v="${esc(i.id)}"><ha-icon icon="${esc(i.icon)}"></ha-icon><span>${esc(i.name)}</span><b>${esc(i.txt || this._fmt(i.e))}</b></button>`).join('') + `<div class="sub" style="margin:12px 0 0;font-size:12px">${T.details}</div>` + this._animBox() + `<div class="sub" style="margin:10px 0 0;font-size:11px">Tenda+ ${CARD_VERSION}</div>`;
    const tabs = [['cmd', T.cmd], ['wx', T.wx], ...(c.show_auto === false ? [] : [['auto', T.auto]]), ['info', T.info]]; this._html(el, `<div class="row"><div><div class="nm">${esc(c.name ?? d.e.attributes.friendly_name ?? '')}</div><div class="cap">${esc(d.label)}</div></div><button class="rnd" data-a="close" aria-label="${T.close}"><ha-icon icon="mdi:close"></ha-icon></button></div><div class="tabs">${tabs.map(([k, n]) => `<button data-a="tab" data-v="${k}" class="${k === t ? 'on' : ''}">${n}</button>`).join('')}</div>${b}${this._msg ? `<div class="toast" style="margin-top:10px">⚠️ ${esc(this._msg)}</div>` : ''}`);
  }
}
/* Su alcune app e browser Home Assistant sostituisce il registro dei componenti dopo che la card si e' gia' registrata: si registra di nuovo / HA may swap the element registry after the card has loaded: register again */
function registra(tag, K) { const f = () => { if (!customElements.get(tag)) customElements.define(tag, K); }; f(); customElements.whenDefined('home-assistant').then(f); let n = 0; const t = setInterval(() => { f(); if (++n > 150) clearInterval(t); }, 200); }
registra('awning-plus-card', AwningPlusCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'awning-plus-card')) window.customCards.push({ type: 'awning-plus-card', name: 'Tenda+ / Awning+', description: TXT[(navigator.language || 'en').startsWith('it') ? 'it' : 'en'].desc, preview: true, documentationURL: 'https://github.com/alfazulu77/awning-plus-card' });
console.info(`%c TENDA+ CARD %c ${CARD_VERSION} `, 'background:#dcc18f;color:#2b1c10;font-weight:700', 'background:#222;color:#dcc18f');
})();
