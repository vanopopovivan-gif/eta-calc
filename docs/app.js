/* ETA Navigator — course, speed and arrival time calculator.
   Everything is computed in the browser. No network requests, no analytics.
   Units: nautical miles (nm) and knots (kn) only. */
'use strict';

/* ---------- Cities (English names) → IANA time zones ---------- */
const CITIES = [
  // Russia
  ['Vladivostok', 'Russia', 'Asia/Vladivostok'],
  ['Nakhodka', 'Russia', 'Asia/Vladivostok'],
  ['Khabarovsk', 'Russia', 'Asia/Vladivostok'],
  ['Yuzhno-Sakhalinsk', 'Russia', 'Asia/Sakhalin'],
  ['Petropavlovsk-Kamchatsky', 'Russia', 'Asia/Kamchatka'],
  ['Magadan', 'Russia', 'Asia/Magadan'],
  ['Anadyr', 'Russia', 'Asia/Anadyr'],
  ['Yakutsk', 'Russia', 'Asia/Yakutsk'],
  ['Chita', 'Russia', 'Asia/Chita'],
  ['Irkutsk', 'Russia', 'Asia/Irkutsk'],
  ['Krasnoyarsk', 'Russia', 'Asia/Krasnoyarsk'],
  ['Novosibirsk', 'Russia', 'Asia/Novosibirsk'],
  ['Omsk', 'Russia', 'Asia/Omsk'],
  ['Yekaterinburg', 'Russia', 'Asia/Yekaterinburg'],
  ['Samara', 'Russia', 'Europe/Samara'],
  ['Moscow', 'Russia', 'Europe/Moscow'],
  ['Saint Petersburg', 'Russia', 'Europe/Moscow'],
  ['Murmansk', 'Russia', 'Europe/Moscow'],
  ['Sochi', 'Russia', 'Europe/Moscow'],
  ['Kaliningrad', 'Russia', 'Europe/Kaliningrad'],
  // Asia
  ['Tokyo', 'Japan', 'Asia/Tokyo'],
  ['Osaka', 'Japan', 'Asia/Tokyo'],
  ['Seoul', 'South Korea', 'Asia/Seoul'],
  ['Busan', 'South Korea', 'Asia/Seoul'],
  ['Shanghai', 'China', 'Asia/Shanghai'],
  ['Beijing', 'China', 'Asia/Shanghai'],
  ['Hong Kong', 'China', 'Asia/Hong_Kong'],
  ['Taipei', 'Taiwan', 'Asia/Taipei'],
  ['Manila', 'Philippines', 'Asia/Manila'],
  ['Singapore', 'Singapore', 'Asia/Singapore'],
  ['Kuala Lumpur', 'Malaysia', 'Asia/Kuala_Lumpur'],
  ['Jakarta', 'Indonesia', 'Asia/Jakarta'],
  ['Surabaya', 'Indonesia', 'Asia/Jakarta'],
  ['Bangkok', 'Thailand', 'Asia/Bangkok'],
  ['Ho Chi Minh City', 'Vietnam', 'Asia/Ho_Chi_Minh'],
  ['Hanoi', 'Vietnam', 'Asia/Ho_Chi_Minh'],
  ['Phnom Penh', 'Cambodia', 'Asia/Phnom_Penh'],
  ['Yangon', 'Myanmar', 'Asia/Yangon'],
  ['Dhaka', 'Bangladesh', 'Asia/Dhaka'],
  ['Kolkata', 'India', 'Asia/Kolkata'],
  ['Mumbai', 'India', 'Asia/Kolkata'],
  ['Delhi', 'India', 'Asia/Kolkata'],
  ['Colombo', 'Sri Lanka', 'Asia/Colombo'],
  ['Karachi', 'Pakistan', 'Asia/Karachi'],
  ['Male', 'Maldives', 'Indian/Maldives'],
  ['Dubai', 'UAE', 'Asia/Dubai'],
  ['Abu Dhabi', 'UAE', 'Asia/Dubai'],
  ['Muscat', 'Oman', 'Asia/Muscat'],
  ['Doha', 'Qatar', 'Asia/Qatar'],
  ['Riyadh', 'Saudi Arabia', 'Asia/Riyadh'],
  ['Jeddah', 'Saudi Arabia', 'Asia/Riyadh'],
  ['Kuwait City', 'Kuwait', 'Asia/Kuwait'],
  ['Tehran', 'Iran', 'Asia/Tehran'],
  ['Baghdad', 'Iraq', 'Asia/Baghdad'],
  ['Baku', 'Azerbaijan', 'Asia/Baku'],
  ['Tbilisi', 'Georgia', 'Asia/Tbilisi'],
  ['Yerevan', 'Armenia', 'Asia/Yerevan'],
  ['Istanbul', 'Turkey', 'Europe/Istanbul'],
  ['Almaty', 'Kazakhstan', 'Asia/Almaty'],
  ['Astana', 'Kazakhstan', 'Asia/Almaty'],
  ['Tashkent', 'Uzbekistan', 'Asia/Tashkent'],
  ['Bishkek', 'Kyrgyzstan', 'Asia/Bishkek'],
  ['Ulaanbaatar', 'Mongolia', 'Asia/Ulaanbaatar'],
  ['Tel Aviv', 'Israel', 'Asia/Jerusalem'],
  ['Beirut', 'Lebanon', 'Asia/Beirut'],
  ['Amman', 'Jordan', 'Asia/Amman'],
  // Europe
  ['London', 'United Kingdom', 'Europe/London'],
  ['Dublin', 'Ireland', 'Europe/Dublin'],
  ['Lisbon', 'Portugal', 'Europe/Lisbon'],
  ['Madrid', 'Spain', 'Europe/Madrid'],
  ['Barcelona', 'Spain', 'Europe/Madrid'],
  ['Paris', 'France', 'Europe/Paris'],
  ['Brussels', 'Belgium', 'Europe/Brussels'],
  ['Amsterdam', 'Netherlands', 'Europe/Amsterdam'],
  ['Berlin', 'Germany', 'Europe/Berlin'],
  ['Munich', 'Germany', 'Europe/Berlin'],
  ['Zurich', 'Switzerland', 'Europe/Zurich'],
  ['Vienna', 'Austria', 'Europe/Vienna'],
  ['Prague', 'Czechia', 'Europe/Prague'],
  ['Warsaw', 'Poland', 'Europe/Warsaw'],
  ['Budapest', 'Hungary', 'Europe/Budapest'],
  ['Bucharest', 'Romania', 'Europe/Bucharest'],
  ['Athens', 'Greece', 'Europe/Athens'],
  ['Sofia', 'Bulgaria', 'Europe/Sofia'],
  ['Belgrade', 'Serbia', 'Europe/Belgrade'],
  ['Kyiv', 'Ukraine', 'Europe/Kyiv'],
  ['Minsk', 'Belarus', 'Europe/Minsk'],
  ['Riga', 'Latvia', 'Europe/Riga'],
  ['Vilnius', 'Lithuania', 'Europe/Vilnius'],
  ['Tallinn', 'Estonia', 'Europe/Tallinn'],
  ['Helsinki', 'Finland', 'Europe/Helsinki'],
  ['Stockholm', 'Sweden', 'Europe/Stockholm'],
  ['Oslo', 'Norway', 'Europe/Oslo'],
  ['Copenhagen', 'Denmark', 'Europe/Copenhagen'],
  ['Reykjavik', 'Iceland', 'Atlantic/Reykjavik'],
  ['Valletta', 'Malta', 'Europe/Malta'],
  ['Nicosia', 'Cyprus', 'Asia/Nicosia'],
  // Africa
  ['Casablanca', 'Morocco', 'Africa/Casablanca'],
  ['Algiers', 'Algeria', 'Africa/Algiers'],
  ['Tunis', 'Tunisia', 'Africa/Tunis'],
  ['Tripoli', 'Libya', 'Africa/Tripoli'],
  ['Cairo', 'Egypt', 'Africa/Cairo'],
  ['Dakar', 'Senegal', 'Africa/Dakar'],
  ['Lagos', 'Nigeria', 'Africa/Lagos'],
  ['Accra', 'Ghana', 'Africa/Accra'],
  ['Kinshasa', 'DR Congo', 'Africa/Kinshasa'],
  ['Luanda', 'Angola', 'Africa/Luanda'],
  ['Cape Town', 'South Africa', 'Africa/Johannesburg'],
  ['Johannesburg', 'South Africa', 'Africa/Johannesburg'],
  ['Nairobi', 'Kenya', 'Africa/Nairobi'],
  ['Addis Ababa', 'Ethiopia', 'Africa/Addis_Ababa'],
  ['Dar es Salaam', 'Tanzania', 'Africa/Dar_es_Salaam'],
  ['Mogadishu', 'Somalia', 'Africa/Mogadishu'],
  ['Antananarivo', 'Madagascar', 'Indian/Antananarivo'],
  ['Port Louis', 'Mauritius', 'Indian/Mauritius'],
  // North America
  ['New York', 'USA', 'America/New_York'],
  ['Boston', 'USA', 'America/New_York'],
  ['Washington', 'USA', 'America/New_York'],
  ['Miami', 'USA', 'America/New_York'],
  ['Chicago', 'USA', 'America/Chicago'],
  ['Houston', 'USA', 'America/Chicago'],
  ['Dallas', 'USA', 'America/Chicago'],
  ['Denver', 'USA', 'America/Denver'],
  ['Phoenix', 'USA', 'America/Phoenix'],
  ['Los Angeles', 'USA', 'America/Los_Angeles'],
  ['San Francisco', 'USA', 'America/Los_Angeles'],
  ['Seattle', 'USA', 'America/Los_Angeles'],
  ['Anchorage', 'USA', 'America/Anchorage'],
  ['Honolulu', 'USA', 'Pacific/Honolulu'],
  ['Toronto', 'Canada', 'America/Toronto'],
  ['Montreal', 'Canada', 'America/Toronto'],
  ['Vancouver', 'Canada', 'America/Vancouver'],
  ['Halifax', 'Canada', 'America/Halifax'],
  ['St. John\'s', 'Canada', 'America/St_Johns'],
  ['Mexico City', 'Mexico', 'America/Mexico_City'],
  ['Havana', 'Cuba', 'America/Havana'],
  ['Panama City', 'Panama', 'America/Panama'],
  ['Bogota', 'Colombia', 'America/Bogota'],
  ['Caracas', 'Venezuela', 'America/Caracas'],
  ['Lima', 'Peru', 'America/Lima'],
  ['Quito', 'Ecuador', 'America/Guayaquil'],
  ['La Paz', 'Bolivia', 'America/La_Paz'],
  ['Santiago', 'Chile', 'America/Santiago'],
  ['Buenos Aires', 'Argentina', 'America/Argentina/Buenos_Aires'],
  ['Montevideo', 'Uruguay', 'America/Montevideo'],
  ['Sao Paulo', 'Brazil', 'America/Sao_Paulo'],
  ['Rio de Janeiro', 'Brazil', 'America/Sao_Paulo'],
  ['Manaus', 'Brazil', 'America/Manaus'],
  ['Georgetown', 'Guyana', 'America/Guyana'],
  ['Paramaribo', 'Suriname', 'America/Paramaribo'],
  // Australia and New Zealand
  ['Sydney', 'Australia', 'Australia/Sydney'],
  ['Melbourne', 'Australia', 'Australia/Melbourne'],
  ['Brisbane', 'Australia', 'Australia/Brisbane'],
  ['Cairns', 'Australia', 'Australia/Brisbane'],
  ['Adelaide', 'Australia', 'Australia/Adelaide'],
  ['Darwin', 'Australia', 'Australia/Darwin'],
  ['Perth', 'Australia', 'Australia/Perth'],
  ['Fremantle', 'Australia', 'Australia/Perth'],
  ['Hobart', 'Australia', 'Australia/Hobart'],
  ['Auckland', 'New Zealand', 'Pacific/Auckland'],
  ['Wellington', 'New Zealand', 'Pacific/Auckland'],
  ['Christchurch', 'New Zealand', 'Pacific/Auckland'],
  ['Waitangi (Chatham Islands)', 'New Zealand', 'Pacific/Chatham'],
  // Pacific islands
  ['Port Moresby', 'Papua New Guinea', 'Pacific/Port_Moresby'],
  ['Guam', 'Guam', 'Pacific/Guam'],
  ['Saipan', 'Northern Mariana Islands', 'Pacific/Saipan'],
  ['Koror', 'Palau', 'Pacific/Palau'],
  ['Honiara', 'Solomon Islands', 'Pacific/Guadalcanal'],
  ['Port Vila', 'Vanuatu', 'Pacific/Efate'],
  ['Noumea', 'New Caledonia', 'Pacific/Noumea'],
  ['Suva', 'Fiji', 'Pacific/Fiji'],
  ['Nadi', 'Fiji', 'Pacific/Fiji'],
  ['Funafuti', 'Tuvalu', 'Pacific/Funafuti'],
  ['Tarawa', 'Kiribati', 'Pacific/Tarawa'],
  ['Majuro', 'Marshall Islands', 'Pacific/Majuro'],
  ['Nauru', 'Nauru', 'Pacific/Nauru'],
  ['Yaren', 'Nauru', 'Pacific/Nauru'],
  ['Apia', 'Samoa', 'Pacific/Apia'],
  ['Nuku\'alofa', 'Tonga', 'Pacific/Tongatapu'],
  ['Fakaofo', 'Tokelau', 'Pacific/Fakaofo'],
  ['Atafu', 'Tokelau', 'Pacific/Fakaofo'],
  ['Kanton Island', 'Kiribati', 'Pacific/Kanton'],
  ['Kiritimati (Christmas Island)', 'Kiribati', 'Pacific/Kiritimati'],
  ['Pago Pago', 'American Samoa', 'Pacific/Pago_Pago'],
  ['Alofi', 'Niue', 'Pacific/Niue'],
  ['Rarotonga', 'Cook Islands', 'Pacific/Rarotonga'],
  ['Papeete', 'French Polynesia', 'Pacific/Tahiti'],
  ['Noumea (Loyalty Islands)', 'New Caledonia', 'Pacific/Noumea'],
  ['Wallis (Uvea)', 'Wallis and Futuna', 'Pacific/Wallis'],
  ['Norfolk Island', 'Norfolk Island', 'Pacific/Norfolk'],
  ['Midway', 'US Minor Outlying Islands', 'Pacific/Midway'],
  ['Palmerston North', 'New Zealand', 'Pacific/Auckland']
];

/* All supported IANA zone ids not covered by the city list (fallback search). */
const EXTRA_ZONES = (function () {
  try {
    if (typeof Intl.supportedValuesOf === 'function') {
      const used = new Set(CITIES.map(c => c[2]));
      return Intl.supportedValuesOf('timeZone').filter(z => !used.has(z));
    }
  } catch (e) { /* ignore */ }
  return [];
})();

/* ---------- DOM ---------- */
const $ = (id) => document.getElementById(id);

const els = {
  themeBtn: $('themeBtn'),
  modeBtns: Array.from(document.querySelectorAll('.mode-btn')),
  dist: $('dist'),
  speed: $('speed'),
  speedNum: $('speedNum'),
  speedMsg: $('speedMsg'),
  fuel: $('fuel'),
  fuelMsg: $('fuelMsg'),
  timeLabel: $('timeLabel'),
  basisRow: $('basisRow'),
  basisBtns: Array.from(document.querySelectorAll('.seg-btn')),
  depDate: $('depDate'),
  depHour: $('depHour'),
  depMin: $('depMin'),
  nowUtc: $('nowUtc'),
  nowLocal: $('nowLocal'),
  depZoneBtn: $('depZoneBtn'),
  arrZoneBtn: $('arrZoneBtn'),
  depZoneName: $('depZoneName'),
  depZoneSub: $('depZoneSub'),
  arrZoneName: $('arrZoneName'),
  arrZoneSub: $('arrZoneSub'),
  destZoneBtn: $('destZoneBtn'),
  destZoneName: $('destZoneName'),
  destZoneSub: $('destZoneSub'),
  destLabel: $('destLabel'),
  destDate: $('destDate'),
  destTime: $('destTime'),
  destZoneLabel: $('destZoneLabel'),
  errorBox: $('errorBox'),
  resultBox: $('resultBox'),
  heroLabel: $('heroLabel'),
  heroValue: $('heroValue'),
  heroNote: $('heroNote'),
  etaLabel: $('etaLabel'),
  etaDate: $('etaDate'),
  etaTime: $('etaTime'),
  etaZone: $('etaZone'),
  u1Label: $('u1Label'),
  u1Value: $('u1Value'),
  u2Label: $('u2Label'),
  u2Value: $('u2Value'),
  tzDiff: $('tzDiff'),
  speedOut: $('speedOut'),
  distOut: $('distOut'),
  durOut: $('durOut'),
  fuelRate: $('fuelRate'),
  fuelTotal: $('fuelTotal'),
  fuelPerNm: $('fuelPerNm'),
  fuelDay: $('fuelDay'),
  checkLine: $('checkLine'),
  refMain: $('refMain'),
  refEtaLocalHead: $('refEtaLocalHead'),
  refEtaUtcHead: $('refEtaUtcHead'),
  refEtaBody: $('refEtaBody'),
  refFixedBody: $('refFixedBody'),
  refFormula: $('refFormula'),
  sheetBackdrop: $('sheetBackdrop'),
  sheetTitle: $('sheetTitle'),
  sheetClose: $('sheetClose'),
  zoneSearch: $('zoneSearch'),
  zoneList: $('zoneList')
};

/* ---------- State ---------- */
const STORE_KEY = 'eta-navigator-v1';
const SPEED_MIN = 8;
const SPEED_MAX = 20;

function defaultZone(pick) {
  return CITIES.find(c => c[2] === pick) || CITIES[0];
}

const state = {
  mode: 'forward',            // forward: departure → ETA | reverse: ETA → departure
  basisForward: 'utc',        // utc | local (departure zone)
  basisReverse: 'local',      // local (arrival zone) | utc
  depZone: 'Asia/Vladivostok',
  arrZone: 'Pacific/Apia',
  destZone: 'Pacific/Apia',
  theme: 'dark',
  pickerTarget: null
};

/* ---------- Time zone helpers ---------- */
const fmtCache = {};
function dtfFor(tz) {
  if (!fmtCache[tz]) {
    fmtCache[tz] = new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hourCycle: 'h23', weekday: 'short'
    });
  }
  return fmtCache[tz];
}

function partsInZone(ms, tz) {
  const parts = dtfFor(tz).formatToParts(new Date(ms));
  const o = {};
  for (const p of parts) o[p.type] = p.value;
  return {
    y: +o.year, mo: +o.month, d: +o.day,
    h: +o.hour % 24, mi: +o.minute, s: +o.second,
    wd: o.weekday
  };
}

function offsetMinutes(ms, tz) {
  const p = partsInZone(ms, tz);
  const asUtc = Date.UTC(p.y, p.mo - 1, p.d, p.h, p.mi, p.s);
  return Math.round((asUtc - Math.floor(ms / 1000) * 1000) / 60000);
}

/* Convert a wall-clock time in zone tz to a UTC instant (ms). ok=false on a DST gap. */
function zonedToUtc(y, mo, d, h, mi, tz) {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let off = offsetMinutes(guess, tz);
  let utc = guess - off * 60000;
  const off2 = offsetMinutes(utc, tz);
  if (off2 !== off) utc = guess - off2 * 60000;
  const check = partsInZone(utc, tz);
  const ok = check.y === y && check.mo === mo && check.d === d && check.h === h && check.mi === mi;
  return { ms: utc, ok };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = { Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun' };

function pad2(n) { return String(n).padStart(2, '0'); }

function offsetLabel(mins) {
  const sign = mins >= 0 ? '+' : '\u2212';
  const a = Math.abs(mins);
  const h = Math.floor(a / 60);
  const m = a % 60;
  return 'UTC' + sign + h + (m ? ':' + pad2(m) : '');
}

function formatLocal(ms, tz) {
  const p = partsInZone(ms, tz);
  const off = offsetMinutes(ms, tz);
  return {
    wd: WD[p.wd] || p.wd,
    dateLong: (WD[p.wd] || p.wd) + ', ' + p.d + ' ' + MONTHS[p.mo - 1] + ' ' + p.y,
    dateShort: p.d + ' ' + MONTHS[p.mo - 1] + ' ' + p.y,
    time: pad2(p.h) + ':' + pad2(p.mi),
    iso: p.y + '-' + pad2(p.mo) + '-' + pad2(p.d) + ' ' + pad2(p.h) + ':' + pad2(p.mi),
    off
  };
}

function formatUtc(ms) {
  const d = new Date(ms);
  return {
    dateLong: WD[['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getUTCDay()]] + ', ' + d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear(),
    dateShort: d.getUTCDate() + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear(),
    time: pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes()),
    iso: d.getUTCFullYear() + '-' + pad2(d.getUTCMonth() + 1) + '-' + pad2(d.getUTCDate()) + ' ' + pad2(d.getUTCHours()) + ':' + pad2(d.getUTCMinutes())
  };
}

function parseNum(v) {
  if (v === null || v === undefined) return NaN;
  const s = String(v).trim().replace(',', '.');
  if (s === '') return NaN;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

function fmtDuration(totalMinutes) {
  const m = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(m / 60);
  const r = m % 60;
  if (h === 0) return r + ' min';
  return h + ' h ' + pad2(r) + ' min';
}

function fmtTzDiff(mins) {
  if (mins === 0) return '0 h';
  const sign = mins > 0 ? '+' : '\u2212';
  const a = Math.abs(mins);
  const h = Math.floor(a / 60);
  const m = a % 60;
  if (m === 0) return sign + h + ' h';
  return sign + h + ' h ' + m + ' min';
}

/* Numbers: plain dot decimal, no locale grouping. */
function fmtFixed(n, digits) {
  return (Math.round(n * Math.pow(10, digits)) / Math.pow(10, digits)).toFixed(digits);
}

function fmtRate(n) {
  return String(Math.round(n * 1000) / 1000);
}

function zoneCity(tz) {
  const c = CITIES.find(x => x[2] === tz);
  return c || [tz.split('/').pop().replace(/_/g, ' '), '', tz];
}

/* ---------- Rendering zones ---------- */
function renderZones() {
  const now = Date.now();
  const dep = zoneCity(state.depZone);
  const arr = zoneCity(state.arrZone);
  els.depZoneName.textContent = dep[0];
  els.depZoneSub.textContent = (dep[1] ? dep[1] + ' · ' : '') + offsetLabel(offsetMinutes(now, state.depZone));
  els.arrZoneName.textContent = arr[0];
  els.arrZoneSub.textContent = (arr[1] ? arr[1] + ' · ' : '') + offsetLabel(offsetMinutes(now, state.arrZone));
  const dest = zoneCity(state.destZone);
  els.destZoneName.textContent = dest[0];
  els.destZoneSub.textContent = (dest[1] ? dest[1] + ' · ' : '') + offsetLabel(offsetMinutes(now, state.destZone));
}

/* ---------- Time field ---------- */
function currentBasis() {
  return state.mode === 'forward' ? state.basisForward : state.basisReverse;
}

function renderTimeField() {
  const forward = state.mode === 'forward';
  const basis = currentBasis();
  const zone = forward ? state.depZone : state.arrZone;
  const city = zoneCity(zone)[0];

  if (forward) {
    els.timeLabel.textContent = basis === 'utc' ? 'Departure time (UTC)' : 'Departure time (' + city + ', local)';
  } else {
    els.timeLabel.textContent = basis === 'utc' ? 'Arrival time (UTC)' : 'Arrival time (' + city + ', local)';
  }

  els.basisRow.hidden = false;
  const btns = els.basisBtns;
  if (forward) {
    btns[0].textContent = 'UTC';
    btns[0].dataset.basis = 'utc';
    btns[1].textContent = 'Departure zone local';
    btns[1].dataset.basis = 'local';
  } else {
    btns[0].textContent = 'Arrival zone local';
    btns[0].dataset.basis = 'local';
    btns[1].textContent = 'UTC';
    btns[1].dataset.basis = 'utc';
  }
  btns.forEach(b => {
    const active = b.dataset.basis === basis;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  els.nowLocal.textContent = forward ? 'Now · dep. zone local' : 'Now · arr. zone local';
}

function readTimeParts() {
  const dv = els.depDate.value;
  if (!dv) return { ok: false };
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dv);
  if (!m) return { ok: false };
  const hRaw = els.depHour.value.trim();
  const mRaw = els.depMin.value.trim();
  if (hRaw === '' || mRaw === '') return { ok: false };
  const h = Number(hRaw);
  const mi = Number(mRaw);
  if (!Number.isInteger(h) || !Number.isInteger(mi) || h < 0 || h > 23 || mi < 0 || mi > 59) return { ok: false };
  return { ok: true, y: +m[1], mo: +m[2], d: +m[3], h, mi };
}

function setTimeFromDate(ms, basis, zone) {
  let p;
  if (basis === 'utc') {
    const d = new Date(ms);
    p = { y: d.getUTCFullYear(), mo: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), mi: d.getUTCMinutes() };
  } else {
    p = partsInZone(ms, zone);
  }
  els.depDate.value = p.y + '-' + pad2(p.mo) + '-' + pad2(p.d);
  els.depHour.value = String(p.h);
  els.depMin.value = pad2(p.mi);
}

/* ---------- Main calculation ---------- */
function showError(msg, sub) {
  els.resultBox.hidden = true;
  els.errorBox.hidden = false;
  els.errorBox.textContent = msg;
  if (sub) {
    const s = document.createElement('small');
    s.textContent = sub;
    els.errorBox.appendChild(s);
  }
  els.refEtaBody.innerHTML = '';
  els.refFixedBody.innerHTML = '';
  els.refMain.textContent = 'Fix the highlighted values to see arrival times for every speed.';
  els.refFormula.textContent = 'Time = distance (nm) ÷ speed (kn). Arrival time = departure time + time underway. Fuel = t/h × hours underway.';
}

function calc() {
  renderZones();
  renderTimeField();

  const dist = parseNum(els.dist.value);
  const speed = parseNum(els.speedNum.value);

  /* Speed field feedback */
  let speedProblem = '';
  if (!Number.isFinite(speed)) speedProblem = 'Enter a speed from 8 to 20 kn.';
  else if (speed < SPEED_MIN || speed > SPEED_MAX) speedProblem = 'Speed must be between 8 and 20 kn.';
  els.speedMsg.textContent = speedProblem;

  /* Quick reference always reflects the current speed when it is valid */
  const speedOk = Number.isFinite(speed) && speed >= SPEED_MIN && speed <= SPEED_MAX;

  if (!Number.isFinite(dist) || dist <= 0) {
    showError('Enter a distance greater than 0 nm.', 'Distance is in nautical miles (nm).');
    return;
  }
  if (dist > 100000) {
    showError('Distance is too large.', 'Maximum 100,000 nm.');
    return;
  }
  if (speedProblem) {
    showError(speedProblem, 'The speed scale runs from 8 to 20 kn (0.1 kn steps).');
    return;
  }

  const t = readTimeParts();
  if (!t.ok) {
    showError('Enter a valid date and time.', 'Hours 00–23, minutes 00–59.');
    return;
  }

  const basis = currentBasis();
  const forward = state.mode === 'forward';
  const zoneForBasis = forward ? state.depZone : state.arrZone;

  let inputMs;
  if (basis === 'utc') {
    inputMs = Date.UTC(t.y, t.mo - 1, t.d, t.h, t.mi);
  } else {
    const conv = zonedToUtc(t.y, t.mo, t.d, t.h, t.mi, zoneForBasis);
    if (!conv.ok) {
      showError('This local time does not exist in ' + zoneCity(zoneForBasis)[0] + '.', 'It falls in a daylight-saving clock change. Pick another time or switch to UTC.');
      return;
    }
    inputMs = conv.ms;
  }
  inputMs = Math.round(inputMs / 60000) * 60000;

  const durationMinExact = (dist / speed) * 60;
  const durationMs = (dist / speed) * 3600000;

  let depMs, arrMs;
  if (forward) {
    depMs = inputMs;
    arrMs = Math.round((depMs + durationMs) / 60000) * 60000;
  } else {
    arrMs = inputMs;
    depMs = Math.round((arrMs - durationMs) / 60000) * 60000;
  }

  const durMin = Math.round(durationMinExact);
  const depLocal = formatLocal(depMs, state.depZone);
  const arrLocal = formatLocal(arrMs, state.arrZone);
  const depUtc = formatUtc(depMs);
  const arrUtc = formatUtc(arrMs);

  const depOff = offsetMinutes(depMs, state.depZone);
  const arrOff = offsetMinutes(arrMs, state.arrZone);
  const diff = arrOff - depOff;

  const distTxt = (Math.round(dist * 100) / 100) + ' nm';
  const speedTxt = (Math.round(speed * 10) / 10) + ' kn';

  /* Hero */
  els.heroLabel.textContent = 'Time underway';
  els.heroValue.textContent = fmtDuration(durMin);
  els.heroNote.textContent = distTxt + ' at ' + speedTxt;

  /* Main block */
  if (forward) {
    els.etaLabel.textContent = 'Arrival — local (arrival zone)';
    els.etaDate.textContent = arrLocal.dateLong;
    els.etaTime.textContent = arrLocal.time;
    els.etaZone.textContent = zoneCity(state.arrZone)[0] + ' · ' + offsetLabel(arrOff);
    els.u1Label.textContent = 'Arrival — UTC';
    els.u1Value.textContent = arrUtc.dateShort + ' · ' + arrUtc.time + ' UTC';
    els.u2Label.textContent = 'Departure — local (departure zone)';
    els.u2Value.textContent = depLocal.dateShort + ' · ' + depLocal.time + ' ' + offsetLabel(depOff);
  } else {
    els.etaLabel.textContent = 'Departure — local (departure zone)';
    els.etaDate.textContent = depLocal.dateLong;
    els.etaTime.textContent = depLocal.time;
    els.etaZone.textContent = zoneCity(state.depZone)[0] + ' · ' + offsetLabel(depOff);
    els.u1Label.textContent = 'Departure — UTC';
    els.u1Value.textContent = depUtc.dateShort + ' · ' + depUtc.time + ' UTC';
    els.u2Label.textContent = 'Arrival — local (arrival zone)';
    els.u2Value.textContent = arrLocal.dateShort + ' · ' + arrLocal.time + ' ' + offsetLabel(arrOff);
  }

  if (diff === 0) {
    els.tzDiff.textContent = '0 h';
  } else {
    els.tzDiff.textContent = fmtTzDiff(diff);
  }

  els.speedOut.textContent = speedTxt;
  els.distOut.textContent = distTxt;
  els.durOut.textContent = fmtDuration(durMin);

  /* Fuel: rate in t/h → total for the passage, per nautical mile, per 24 h */
  const fuelRateRaw = parseNum(els.fuel.value);
  const fuelValid = Number.isFinite(fuelRateRaw) && fuelRateRaw >= 0;
  let fuelProblem = '';
  if (!Number.isFinite(fuelRateRaw)) fuelProblem = 'Enter a fuel consumption in tonnes per hour, or 0 if it is not known.';
  else if (fuelRateRaw < 0) fuelProblem = 'Fuel consumption cannot be negative.';
  els.fuelMsg.textContent = fuelProblem;

  const rate = fuelValid ? fuelRateRaw : 0;
  const hoursUnderway = durationMinExact / 60;
  let fuelTotalExact = 0;
  if (fuelValid && rate > 0) {
    const totalFuel = rate * hoursUnderway;
    els.fuelRate.textContent = fmtRate(rate) + ' t/h';
    els.fuelTotal.textContent = fmtFixed(totalFuel, 2) + ' t';
    els.fuelPerNm.textContent = (dist > 0 ? fmtFixed(totalFuel / dist, 4) : '—') + ' t/nm';
    els.fuelDay.textContent = fmtFixed(rate * 24, 2) + ' t';
    fuelTotalExact = totalFuel;
  } else {
    els.fuelRate.textContent = 'not specified';
    els.fuelTotal.textContent = 'not specified';
    els.fuelPerNm.textContent = 'not specified';
    els.fuelDay.textContent = 'not specified';
  }

  /* Check line */
  let check = '';
  check += 'Check: ' + distTxt + ' \u00f7 ' + speedTxt + ' = ' + fmtDuration(durMin) + '. ';
  if (forward) {
    check += 'Departure ' + depUtc.dateShort + ' ' + depUtc.time + ' UTC + ' + fmtDuration(durMin) + ' = arrival ' + arrUtc.dateShort + ' ' + arrUtc.time + ' UTC. ';
  } else {
    check += 'Arrival ' + arrUtc.dateShort + ' ' + arrUtc.time + ' UTC \u2212 ' + fmtDuration(durMin) + ' = departure ' + depUtc.dateShort + ' ' + depUtc.time + ' UTC. ';
  }
  if (diff !== 0) {
    check += 'The arrival clock is ' + fmtTzDiff(Math.abs(diff)).replace('+', '') + (diff > 0 ? ' ahead of ' : ' behind ') + 'the departure clock.';
  } else {
    check += 'Departure and arrival clocks show the same time.';
  }
  els.checkLine.textContent = check;

  /* Fuel check line */
  if (fuelValid && rate > 0) {
    els.checkLine.textContent += ' Fuel: ' + fmtRate(rate) + ' t/h \u00d7 ' +
      fmtFixed(hoursUnderway, 2) + ' h underway = ' + fmtFixed(fuelTotalExact, 2) + ' t for the passage.';
  } else {
    els.checkLine.textContent += ' Fuel consumption is not specified, so fuel for the passage is not calculated.';
  }

  /* Final destination (city of arrival) */
  const destLocal = formatLocal(arrMs, state.destZone);
  els.destLabel.textContent = 'Arrival — final destination (local)';
  els.destDate.textContent = destLocal.dateLong;
  els.destTime.textContent = destLocal.time;
  els.destZoneLabel.textContent = zoneCity(state.destZone)[0] + ' · ' + offsetLabel(offsetMinutes(arrMs, state.destZone));

  /* Quick reference table: ETA for every whole speed 8–20 kn */
  renderReference({
    mode: forward ? 'forward' : 'reverse',
    dist: dist,
    speed: speedOk ? speed : null,
    depMs: depMs,
    arrMs: arrMs,
    valid: true
  });

  els.errorBox.hidden = true;
  els.resultBox.hidden = false;
}

function fmtHM(totalMinutes) {
  const m = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(m / 60);
  return h + ':' + pad2(m % 60);
}

/* Quick reference: ETA for every whole speed 8–20 kn for the entered distance */
function renderReference(ctx) {
  const mode = ctx && ctx.mode === 'reverse' ? 'reverse' : 'forward';
  const dist = ctx && Number.isFinite(ctx.dist) ? ctx.dist : NaN;
  const speed = ctx && Number.isFinite(ctx.speed) ? ctx.speed : null;
  const valid = !!(ctx && ctx.valid && Number.isFinite(dist) && dist > 0);

  els.refEtaLocalHead.textContent = mode === 'forward'
    ? 'Arrival (local, arrival zone)'
    : 'Departure (local, departure zone)';
  els.refEtaUtcHead.textContent = mode === 'forward' ? 'Arrival (UTC)' : 'Departure (UTC)';

  els.refEtaBody.innerHTML = '';
  els.refFixedBody.innerHTML = '';

  if (!valid) {
    els.refMain.textContent = 'Enter a distance and a valid date to see arrival times for every speed.';
    els.refFormula.textContent = 'Time = distance (nm) \u00f7 speed (kn). Arrival time = departure time + time underway. Fuel = t/h \u00d7 hours underway.';
    return;
  }

  const cur = speed === null ? null : Math.round(speed);
  const depLocal0 = formatLocal(ctx.depMs, state.depZone);
  const arrLocal0 = formatLocal(ctx.arrMs, state.arrZone);

  for (let s = SPEED_MIN; s <= SPEED_MAX; s++) {
    const durMs = (dist / s) * 3600000;
    const durMin = (dist / s) * 60;
    let ms;
    if (mode === 'forward') ms = ctx.depMs + durMs;
    else ms = ctx.arrMs - durMs;
    const local = mode === 'forward' ? formatLocal(ms, state.arrZone) : formatLocal(ms, state.depZone);
    const utc = formatUtc(ms);
    const tr = document.createElement('tr');
    if (cur !== null && s === cur) tr.className = 'cur';
    const c1 = document.createElement('td');
    c1.textContent = s + ' kn';
    const c2 = document.createElement('td');
    c2.textContent = fmtHM(durMin);
    const c3 = document.createElement('td');
    c3.textContent = local.dateShort + ' \u00b7 ' + local.time;
    const c4 = document.createElement('td');
    c4.textContent = utc.dateShort + ' \u00b7 ' + utc.time;
    tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3); tr.appendChild(c4);
    els.refEtaBody.appendChild(tr);
  }

  /* Extra block: time for 100 nm and 500 nm */
  [8, 10, 12, 15, 20].forEach(function (s) {
    const tr = document.createElement('tr');
    const c1 = document.createElement('td');
    c1.textContent = s + ' kn';
    const c2 = document.createElement('td');
    c2.textContent = fmtHM((100 / s) * 60);
    const c3 = document.createElement('td');
    c3.textContent = fmtHM((500 / s) * 60);
    tr.appendChild(c1); tr.appendChild(c2); tr.appendChild(c3);
    els.refFixedBody.appendChild(tr);
  });

  const distTxt = (Math.round(dist * 100) / 100) + ' nm';
  if (mode === 'forward') {
    els.refMain.textContent = distTxt + ' \u00b7 departure ' + depLocal0.dateShort + ' ' + formatUtc(ctx.depMs).time +
      ' UTC \u2014 arrival time for every speed from 8 to 20 kn (the row of the current speed is highlighted).';
    els.refFormula.textContent = 'Time = distance (nm) \u00f7 speed (kn). Arrival = departure + time underway, shown in the arrival zone and in UTC. Fuel = t/h \u00d7 hours underway.';
  } else {
    els.refMain.textContent = distTxt + ' \u00b7 arrival ' + arrLocal0.dateShort + ' ' + formatUtc(ctx.arrMs).time +
      ' UTC \u2014 departure time for every speed from 8 to 20 kn (the row of the current speed is highlighted).';
    els.refFormula.textContent = 'Time = distance (nm) \u00f7 speed (kn). Departure = arrival \u2212 time underway, shown in the departure zone and in UTC. Fuel = t/h \u00d7 hours underway.';
  }
}

/* ---------- Zone picker ---------- */
function buildZoneList(query) {
  const q = (query || '').trim().toLowerCase();
  const items = [];
  const seen = new Set();
  for (const c of CITIES) {
    const hay = (c[0] + ' ' + c[1] + ' ' + c[2]).toLowerCase().replace(/_/g, ' ');
    if (q && !hay.includes(q)) continue;
    const key = c[2] + '|' + c[0];
    if (seen.has(key)) continue;
    seen.add(key);
    items.push({ name: c[0], sub: c[1] + ' · ' + c[2], tz: c[2] });
  }
  if (q) {
    for (const z of EXTRA_ZONES) {
      if (!z.toLowerCase().replace(/_/g, ' ').includes(q)) continue;
      items.push({ name: z.split('/').pop().replace(/_/g, ' '), sub: 'IANA zone · ' + z, tz: z });
    }
  }
  return items.slice(0, 120);
}

function renderZoneList(query) {
  const items = buildZoneList(query);
  const current = state.pickerTarget === 'dep' ? state.depZone
    : (state.pickerTarget === 'dest' ? state.destZone : state.arrZone);
  const now = Date.now();
  els.zoneList.innerHTML = '';
  if (!items.length) {
    const li = document.createElement('li');
    li.className = 'zone-empty';
    li.textContent = 'No time zone matches "' + query + '". Try an IANA name such as "Pacific/Apia".';
    els.zoneList.appendChild(li);
    return;
  }
  for (const it of items) {
    const li = document.createElement('li');
    li.className = 'zone-item';
    li.setAttribute('role', 'option');
    if (it.tz === current) li.setAttribute('aria-selected', 'true');
    const left = document.createElement('div');
    const n = document.createElement('div');
    n.className = 'zi-name';
    n.textContent = it.name;
    const s = document.createElement('div');
    s.className = 'zi-sub';
    s.textContent = it.sub;
    left.appendChild(n);
    left.appendChild(s);
    const off = document.createElement('div');
    off.className = 'zi-off';
    off.textContent = offsetLabel(offsetMinutes(now, it.tz));
    li.appendChild(left);
    li.appendChild(off);
    li.addEventListener('click', () => {
      if (state.pickerTarget === 'dep') {
        state.depZone = it.tz;
      } else if (state.pickerTarget === 'dest') {
        state.destZone = it.tz;
      } else {
        const oldArr = state.arrZone;
        state.arrZone = it.tz;
        /* Keep the final destination in step with the arrival city until it is set on its own */
        if (state.destZone === oldArr) state.destZone = it.tz;
      }
      closePicker();
      saveState();
      calc();
    });
    els.zoneList.appendChild(li);
  }
}

function openPicker(target) {
  state.pickerTarget = target;
  els.sheetTitle.textContent = target === 'dep' ? 'Departure time zone'
    : (target === 'dest' ? 'Final destination (city and time zone)' : 'Arrival time zone');
  els.zoneSearch.value = '';
  renderZoneList('');
  els.zoneSearch.placeholder = target === 'dep'
    ? 'Search city, country or IANA zone'
    : 'Search city, country or IANA zone';
  els.sheetBackdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  setTimeout(() => els.zoneSearch.focus(), 30);
}

function closePicker() {
  els.sheetBackdrop.hidden = true;
  document.body.style.overflow = '';
}

/* ---------- Speed sync ---------- */
function syncSpeedFromSlider() {
  els.speedNum.value = els.speed.value;
}
function syncSliderFromNumber() {
  const n = parseNum(els.speedNum.value);
  if (Number.isFinite(n)) {
    const c = Math.min(SPEED_MAX, Math.max(SPEED_MIN, n));
    els.speed.value = String(Math.round(c * 10) / 10);
  }
}

/* ---------- Persistence ---------- */
function saveState() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({
      mode: state.mode,
      basisForward: state.basisForward,
      basisReverse: state.basisReverse,
      depZone: state.depZone,
      arrZone: state.arrZone,
      destZone: state.destZone,
      theme: state.theme,
      dist: els.dist.value,
      speed: els.speedNum.value,
      fuel: els.fuel.value,
      depDate: els.depDate.value,
      depHour: els.depHour.value,
      depMin: els.depMin.value
    }));
  } catch (e) { /* storage may be unavailable */ }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return false;
    const s = JSON.parse(raw);
    if (s.mode === 'forward' || s.mode === 'reverse') state.mode = s.mode;
    if (s.basisForward === 'utc' || s.basisForward === 'local') state.basisForward = s.basisForward;
    if (s.basisReverse === 'utc' || s.basisReverse === 'local') state.basisReverse = s.basisReverse;
    if (typeof s.depZone === 'string' && s.depZone) state.depZone = s.depZone;
    if (typeof s.arrZone === 'string' && s.arrZone) state.arrZone = s.arrZone;
    if (typeof s.destZone === 'string' && s.destZone) state.destZone = s.destZone;
    else state.destZone = state.arrZone;
    if (s.theme === 'light' || s.theme === 'dark') state.theme = s.theme;
    if (typeof s.dist === 'string' && s.dist !== '') els.dist.value = s.dist;
    if (typeof s.fuel === 'string') els.fuel.value = s.fuel;
    if (typeof s.speed === 'string' && s.speed !== '') {
      els.speedNum.value = s.speed;
      const n = parseNum(s.speed);
      if (Number.isFinite(n)) els.speed.value = String(Math.min(SPEED_MAX, Math.max(SPEED_MIN, n)));
    }
    if (typeof s.depDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s.depDate)) els.depDate.value = s.depDate;
    if (typeof s.depHour === 'string' && s.depHour !== '') els.depHour.value = s.depHour;
    if (typeof s.depMin === 'string' && s.depMin !== '') els.depMin.value = s.depMin;
    return true;
  } catch (e) {
    return false;
  }
}

/* ---------- Theme ---------- */
function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  els.themeBtn.textContent = state.theme === 'dark' ? '\u263E' : '\u2600';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#0b1a2b' : '#eef3f8');
}

/* ---------- Mode ---------- */
function renderMode() {
  els.modeBtns.forEach(b => {
    const on = b.dataset.mode === state.mode;
    b.classList.toggle('active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
}

/* ---------- Events ---------- */
function bindEvents() {
  els.themeBtn.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  els.modeBtns.forEach(b => b.addEventListener('click', () => {
    state.mode = b.dataset.mode;
    renderMode();
    calc();
    saveState();
  }));

  els.basisBtns.forEach(b => b.addEventListener('click', () => {
    if (state.mode === 'forward') state.basisForward = b.dataset.basis;
    else state.basisReverse = b.dataset.basis;
    calc();
    saveState();
  }));

  els.dist.addEventListener('input', () => { calc(); saveState(); });

  els.speed.addEventListener('input', () => {
    syncSpeedFromSlider();
    calc();
    saveState();
  });

  els.speedNum.addEventListener('input', () => {
    syncSliderFromNumber();
    calc();
    saveState();
  });

  els.fuel.addEventListener('input', () => { calc(); saveState(); });

  els.speedNum.addEventListener('change', () => {
    const n = parseNum(els.speedNum.value);
    if (Number.isFinite(n)) {
      const c = Math.min(SPEED_MAX, Math.max(SPEED_MIN, n));
      if (c !== n) els.speedNum.value = String(c);
    }
    syncSliderFromNumber();
    calc();
    saveState();
  });

  [els.depDate, els.depHour, els.depMin].forEach(el => el.addEventListener('input', () => { calc(); saveState(); }));
  [els.depHour, els.depMin].forEach(el => el.addEventListener('change', () => {
    const max = el === els.depHour ? 23 : 59;
    let n = parseInt(el.value, 10);
    if (Number.isFinite(n)) {
      n = Math.min(max, Math.max(0, n));
      el.value = el === els.depMin ? pad2(n) : String(n);
    }
    calc();
    saveState();
  }));

  els.nowUtc.addEventListener('click', () => {
    if (state.mode === 'forward') state.basisForward = 'utc';
    else state.basisReverse = 'utc';
    setTimeFromDate(Date.now(), 'utc', null);
    calc();
    saveState();
  });

  els.nowLocal.addEventListener('click', () => {
    const forward = state.mode === 'forward';
    const zone = forward ? state.depZone : state.arrZone;
    if (forward) state.basisForward = 'local';
    else state.basisReverse = 'local';
    setTimeFromDate(Date.now(), 'local', zone);
    calc();
    saveState();
  });

  els.depZoneBtn.addEventListener('click', () => openPicker('dep'));
  els.arrZoneBtn.addEventListener('click', () => openPicker('arr'));
  els.destZoneBtn.addEventListener('click', () => openPicker('dest'));
  els.sheetClose.addEventListener('click', closePicker);
  els.sheetBackdrop.addEventListener('click', (e) => { if (e.target === els.sheetBackdrop) closePicker(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !els.sheetBackdrop.hidden) closePicker(); });
  els.zoneSearch.addEventListener('input', () => renderZoneList(els.zoneSearch.value));
}

/* ---------- Init ---------- */
function init() {
  const systemLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  state.theme = systemLight ? 'light' : 'dark';
  const hadStored = loadState();
  applyTheme();
  if (!hadStored) {
    // Out-of-the-box example: departure in Vladivostok (UTC+10), arrival in Apia (UTC+13)
    const now = Date.now();
    setTimeFromDate(now, 'utc', null);
  }
  renderMode();
  bindEvents();
  if (!els.dist.value) els.dist.value = '240';
  if (!els.speedNum.value) els.speedNum.value = '12';
  if (els.fuel.value === '' || els.fuel.value === null) els.fuel.value = '0.4';
  if (!els.depDate.value) setTimeFromDate(Date.now(), 'utc', null);
  calc();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
