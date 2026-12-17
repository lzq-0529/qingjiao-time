/* ==========================================================================
   QingJiao Time — Interactive Daylight Studio, Scrubber, Solar Engine & ⌘K
   Zero dependencies · Native Intl.DateTimeFormat IANA Engine · RFC-5545 .ics
   ========================================================================== */
(function () {
  'use strict';

  const CITIES = [{"slug":"new-york","name":"New York","country":"United States","countryCode":"US","region":"Americas","tz":"America/New_York","lat":40.7128,"lon":-74.006,"iata":"JFK","currency":"USD","aliases":["nyc","ny","manhattan","est","edt","eastern","jfk"]},{"slug":"san-francisco","name":"San Francisco","country":"United States","countryCode":"US","region":"Americas","tz":"America/Los_Angeles","lat":37.7749,"lon":-122.4194,"iata":"SFO","currency":"USD","aliases":["sf","bay area","silicon valley","pst","pdt","pacific","sfo","california"]},{"slug":"london","name":"London","country":"United Kingdom","countryCode":"GB","region":"Europe","tz":"Europe/London","lat":51.5074,"lon":-0.1278,"iata":"LHR","currency":"GBP","aliases":["uk","britain","england","gmt","bst","lhr","lon"]},{"slug":"tokyo","name":"Tokyo","country":"Japan","countryCode":"JP","region":"Asia-Pacific","tz":"Asia/Tokyo","lat":35.6762,"lon":139.6503,"iata":"HND","currency":"JPY","aliases":["japan","jp","jst","hnd","nrt","tyo"]},{"slug":"singapore","name":"Singapore","country":"Singapore","countryCode":"SG","region":"Asia-Pacific","tz":"Asia/Singapore","lat":1.3521,"lon":103.8198,"iata":"SIN","currency":"SGD","aliases":["sg","sgt","sin"]},{"slug":"berlin","name":"Berlin","country":"Germany","countryCode":"DE","region":"Europe","tz":"Europe/Berlin","lat":52.52,"lon":13.405,"iata":"BER","currency":"EUR","aliases":["germany","de","cet","cest","ber"]},{"slug":"paris","name":"Paris","country":"France","countryCode":"FR","region":"Europe","tz":"Europe/Paris","lat":48.8566,"lon":2.3522,"iata":"CDG","currency":"EUR","aliases":["france","fr","cet","cest","cdg","par"]},{"slug":"sydney","name":"Sydney","country":"Australia","countryCode":"AU","region":"Asia-Pacific","tz":"Australia/Sydney","lat":-33.8688,"lon":151.2093,"iata":"SYD","currency":"AUD","aliases":["australia","au","aest","aedt","syd"]},{"slug":"dubai","name":"Dubai","country":"United Arab Emirates","countryCode":"AE","region":"Middle East","tz":"Asia/Dubai","lat":25.2048,"lon":55.2708,"iata":"DXB","currency":"AED","aliases":["uae","gst","dxb","emirates"]},{"slug":"shanghai","name":"Shanghai","country":"China","countryCode":"CN","region":"Asia-Pacific","tz":"Asia/Shanghai","lat":31.2304,"lon":121.4737,"iata":"PVG","currency":"CNY","aliases":["china","cn","cst","beijing","pvg","sha"]},{"slug":"hong-kong","name":"Hong Kong","country":"Hong Kong SAR","countryCode":"HK","region":"Asia-Pacific","tz":"Asia/Hong_Kong","lat":22.3193,"lon":114.1694,"iata":"HKG","currency":"HKD","aliases":["hk","hkt","hkg"]},{"slug":"seoul","name":"Seoul","country":"South Korea","countryCode":"KR","region":"Asia-Pacific","tz":"Asia/Seoul","lat":37.5665,"lon":126.978,"iata":"ICN","currency":"KRW","aliases":["korea","kr","kst","icn","sel"]},{"slug":"toronto","name":"Toronto","country":"Canada","countryCode":"CA","region":"Americas","tz":"America/Toronto","lat":43.6532,"lon":-79.3832,"iata":"YYZ","currency":"CAD","aliases":["canada","ca","yyz","ontario","est","edt"]},{"slug":"chicago","name":"Chicago","country":"United States","countryCode":"US","region":"Americas","tz":"America/Chicago","lat":41.8781,"lon":-87.6298,"iata":"ORD","currency":"USD","aliases":["chi","ord","cst","cdt","central","illinois"]},{"slug":"austin","name":"Austin","country":"United States","countryCode":"US","region":"Americas","tz":"America/Chicago","lat":30.2672,"lon":-97.7431,"iata":"AUS","currency":"USD","aliases":["atx","texas","tx","aus","cst","cdt"]},{"slug":"seattle","name":"Seattle","country":"United States","countryCode":"US","region":"Americas","tz":"America/Los_Angeles","lat":47.6062,"lon":-122.3321,"iata":"SEA","currency":"USD","aliases":["sea","washington","wa","pst","pdt","pacific"]},{"slug":"amsterdam","name":"Amsterdam","country":"Netherlands","countryCode":"NL","region":"Europe","tz":"Europe/Amsterdam","lat":52.3676,"lon":4.9041,"iata":"AMS","currency":"EUR","aliases":["netherlands","nl","holland","ams","cet","cest"]},{"slug":"zurich","name":"Zurich","country":"Switzerland","countryCode":"CH","region":"Europe","tz":"Europe/Zurich","lat":47.3769,"lon":8.5417,"iata":"ZRH","currency":"CHF","aliases":["switzerland","ch","zrh","cet","cest"]},{"slug":"stockholm","name":"Stockholm","country":"Sweden","countryCode":"SE","region":"Europe","tz":"Europe/Stockholm","lat":59.3293,"lon":18.0686,"iata":"ARN","currency":"SEK","aliases":["sweden","se","arn","nordic","cet","cest"]},{"slug":"dublin","name":"Dublin","country":"Ireland","countryCode":"IE","region":"Europe","tz":"Europe/Dublin","lat":53.3498,"lon":-6.2603,"iata":"DUB","currency":"EUR","aliases":["ireland","ie","dub","gmt","ist"]},{"slug":"madrid","name":"Madrid","country":"Spain","countryCode":"ES","region":"Europe","tz":"Europe/Madrid","lat":40.4168,"lon":-3.7038,"iata":"MAD","currency":"EUR","aliases":["spain","es","mad","cet","cest"]},{"slug":"mumbai","name":"Mumbai","country":"India","countryCode":"IN","region":"Asia-Pacific","tz":"Asia/Kolkata","lat":19.076,"lon":72.8777,"iata":"BOM","currency":"INR","aliases":["india","in","ist","bom","bombay","bengaluru","delhi"]},{"slug":"sao-paulo","name":"São Paulo","country":"Brazil","countryCode":"BR","region":"Americas","tz":"America/Sao_Paulo","lat":-23.5505,"lon":-46.6333,"iata":"GRU","currency":"BRL","aliases":["brazil","br","sao paulo","brt","gru","sp"]},{"slug":"vancouver","name":"Vancouver","country":"Canada","countryCode":"CA","region":"Americas","tz":"America/Vancouver","lat":49.2827,"lon":-123.1207,"iata":"YVR","currency":"CAD","aliases":["canada","bc","yvr","pst","pdt"]},{"slug":"denver","name":"Denver","country":"United States","countryCode":"US","region":"Americas","tz":"America/Denver","lat":39.7392,"lon":-104.9903,"iata":"DEN","currency":"USD","aliases":["colorado","co","den","mst","mdt","mountain"]},{"slug":"bangkok","name":"Bangkok","country":"Thailand","countryCode":"TH","region":"Asia-Pacific","tz":"Asia/Bangkok","lat":13.7563,"lon":100.5018,"iata":"BKK","currency":"THB","aliases":["thailand","th","bkk","ict"]},{"slug":"auckland","name":"Auckland","country":"New Zealand","countryCode":"NZ","region":"Asia-Pacific","tz":"Pacific/Auckland","lat":-36.8485,"lon":174.7633,"iata":"AKL","currency":"NZD","aliases":["new zealand","nz","akl","nzst","nzdt"]},{"slug":"warsaw","name":"Warsaw","country":"Poland","countryCode":"PL","region":"Europe","tz":"Europe/Warsaw","lat":52.2297,"lon":21.0122,"iata":"WAW","currency":"PLN","aliases":["poland","pl","waw","cet","cest"]},{"slug":"tel-aviv","name":"Tel Aviv","country":"Israel","countryCode":"IL","region":"Middle East","tz":"Asia/Jerusalem","lat":32.0853,"lon":34.7818,"iata":"TLV","currency":"ILS","aliases":["israel","il","tlv","ist","idt","jerusalem"]},{"slug":"mexico-city","name":"Mexico City","country":"Mexico","countryCode":"MX","region":"Americas","tz":"America/Mexico_City","lat":19.4326,"lon":-99.1332,"iata":"MEX","currency":"MXN","aliases":["mexico","mx","cdmx","mex","cst"]}];
  const CITY_MAP = Object.create(null);
  const TZ_TO_SLUG = Object.create(null);
  CITIES.forEach((c, idx) => {
    c._idx = idx;
    CITY_MAP[c.slug] = c;
    if (!TZ_TO_SLUG[c.tz]) TZ_TO_SLUG[c.tz] = c.slug;
  });

  // Expand picker & ⌘K to ALL 400+ global IANA timezones supported by browser Intl
  const ALL_CITIES = CITIES.slice();
  const REGION_LAT = {
    Europe: 48, America: 34, Asia: 26, Australia: -31, Pacific: -12, Africa: 4, Atlantic: 32, Indian: -10, Antarctica: -68
  };
  function registerGlobalIANACities() {
    let zones = [];
    try {
      if (typeof Intl !== 'undefined' && typeof Intl.supportedValuesOf === 'function') {
        zones = Intl.supportedValuesOf('timeZone');
      }
    } catch (_) {}
    const nowRef = new Date();
    for (let i = 0; i < zones.length; i++) {
      const tz = zones[i];
      if (!tz || tz.indexOf('/') === -1 || tz.startsWith('Etc/')) continue;
      if (TZ_TO_SLUG[tz]) continue;
      const parts = tz.split('/');
      const region = parts[0];
      const cityRaw = parts[parts.length - 1].replace(/_/g, ' ');
      const slug = 'tz-' + tz.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (CITY_MAP[slug]) continue;
      let offMin = 0;
      try { offMin = getOffsetMinutes(nowRef, tz); } catch (_) { continue; }
      const lon = Math.max(-180, Math.min(180, (offMin / 60) * 15));
      const lat = REGION_LAT[region] !== undefined ? REGION_LAT[region] : 25;
      const obj = {
        slug,
        name: cityRaw,
        country: parts.length > 2 ? parts[1].replace(/_/g, ' ') : region,
        countryCode: region.slice(0, 2).toUpperCase(),
        iata: tz.split('/').pop().slice(0, 3).toUpperCase(),
        tz,
        region,
        lat,
        lon,
        aliases: [tz.replace(/_/g, ' '), region],
        isDynamic: true
      };
      CITY_MAP[slug] = obj;
      TZ_TO_SLUG[tz] = slug;
      ALL_CITIES.push(obj);
    }
  }

  const PRESETS = [
    { label: 'SF ↔ London', slugs: ['san-francisco', 'london'] },
    { label: 'NYC ↔ Berlin', slugs: ['new-york', 'berlin'] },
    { label: 'Singapore ↔ SF', slugs: ['singapore', 'san-francisco'] },
    { label: 'Tokyo ↔ NYC', slugs: ['tokyo', 'new-york'] },
    { label: 'London ↔ Sydney', slugs: ['london', 'sydney'] }
  ];

  // Cached Intl.DateTimeFormat instances for zero-jank 60fps scrubbing
  const partsFormatterCache = Object.create(null);
  const abbrevFormatterCache = Object.create(null);
  const longDateFormatterCache = Object.create(null);

  function getPartsFormatter(tz) {
    if (!partsFormatterCache[tz]) {
      partsFormatterCache[tz] = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        weekday: 'short',
        hourCycle: 'h23'
      });
    }
    return partsFormatterCache[tz];
  }

  function getAbbrevFormatter(tz) {
    if (!abbrevFormatterCache[tz]) {
      abbrevFormatterCache[tz] = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        timeZoneName: 'short',
        hour: '2-digit'
      });
    }
    return abbrevFormatterCache[tz];
  }

  function getLongDateFormatter(tz) {
    if (!longDateFormatterCache[tz]) {
      longDateFormatterCache[tz] = new Intl.DateTimeFormat('en-US', {
        timeZone: tz,
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      });
    }
    return longDateFormatterCache[tz];
  }

  function getZonedParts(date, tz) {
    const parts = getPartsFormatter(tz).formatToParts(date);
    const out = { year: 2026, month: 1, day: 1, hour: 0, minute: 0, second: 0, weekday: 'Mon' };
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (p.type === 'year') out.year = parseInt(p.value, 10);
      else if (p.type === 'month') out.month = parseInt(p.value, 10);
      else if (p.type === 'day') out.day = parseInt(p.value, 10);
      else if (p.type === 'hour') out.hour = parseInt(p.value, 10) % 24;
      else if (p.type === 'minute') out.minute = parseInt(p.value, 10);
      else if (p.type === 'second') out.second = parseInt(p.value, 10);
      else if (p.type === 'weekday') out.weekday = p.value;
    }
    return out;
  }

  function getOffsetMinutes(date, tz) {
    const p = getZonedParts(date, tz);
    const asUTC = Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
    const utcTrunc = Math.floor(date.getTime() / 1000) * 1000;
    return Math.round((asUTC - utcTrunc) / 60000);
  }

  function formatUtcOffset(offsetMin) {
    const sign = offsetMin >= 0 ? '+' : '-';
    const abs = Math.abs(offsetMin);
    const h = Math.floor(abs / 60);
    const m = abs % 60;
    return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, '0')}`;
  }

  function getTzAbbrev(date, tz) {
    const parts = getAbbrevFormatter(tz).formatToParts(date);
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].type === 'timeZoneName') return parts[i].value;
    }
    return formatUtcOffset(getOffsetMinutes(date, tz));
  }

  function isDSTActive(date, tz) {
    const y = date.getUTCFullYear();
    const jan = getOffsetMinutes(new Date(Date.UTC(y, 0, 1, 12, 0)), tz);
    const jul = getOffsetMinutes(new Date(Date.UTC(y, 6, 1, 12, 0)), tz);
    if (jan === jul) return false;
    const cur = getOffsetMinutes(date, tz);
    return cur > Math.min(jan, jul);
  }

  function getMidnightUTCForLocalDate(dateStr, tz) {
    const [y, m, d] = dateStr.split('-').map((v) => parseInt(v, 10));
    const guess = Date.UTC(y, m - 1, d, 0, 0, 0);
    const off1 = getOffsetMinutes(new Date(guess), tz);
    const t1 = guess - off1 * 60000;
    const off2 = getOffsetMinutes(new Date(t1), tz);
    return guess - off2 * 60000;
  }

  function pad2(n) {
    return String(Math.floor(n)).padStart(2, '0');
  }

  function formatTimeParts(hour, minute, second, use24h, includeSeconds) {
    if (use24h) {
      return {
        hm: `${pad2(hour)}:${pad2(minute)}`,
        sec: includeSeconds ? `:${pad2(second)}` : '',
        ampm: ''
      };
    }
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const h12 = hour % 12 === 0 ? 12 : hour % 12;
    return {
      hm: `${h12}:${pad2(minute)}`,
      sec: includeSeconds ? `:${pad2(second)}` : '',
      ampm
    };
  }

  function formatTimeCompact(hour, minute, use24h) {
    const t = formatTimeParts(hour, minute, 0, use24h, false);
    return use24h ? t.hm : `${t.hm} ${t.ampm}`;
  }

  function formatDecimalHour(decHour, use24h) {
    const norm = ((decHour % 24) + 24) % 24;
    const h = Math.floor(norm);
    const m = Math.round((norm - h) * 60) % 60;
    return formatTimeCompact(h, m, use24h);
  }

  function getDayDiff(partsCity, partsRef) {
    const a = Date.UTC(partsCity.year, partsCity.month - 1, partsCity.day);
    const b = Date.UTC(partsRef.year, partsRef.month - 1, partsRef.day);
    return Math.round((a - b) / 86400000);
  }

  const nextDstCache = Object.create(null);
  function getNextDSTTransition(tz, refDate) {
    const key = tz + ':' + refDate.getUTCFullYear() + '-' + refDate.getUTCMonth();
    if (nextDstCache[key] !== undefined) return nextDstCache[key];
    const startMs = refDate.getTime();
    let prevOff = getOffsetMinutes(refDate, tz);
    const dayMs = 86400000;
    let foundDay = null;
    let nextOff = prevOff;
    for (let d = 1; d <= 366; d += 7) {
      const probe = new Date(startMs + d * dayMs);
      const off = getOffsetMinutes(probe, tz);
      if (off !== prevOff) {
        let lo = startMs + (d - 7) * dayMs;
        let hi = startMs + d * dayMs;
        while (hi - lo > 3600000) {
          const mid = Math.floor((lo + hi) / 2);
          if (getOffsetMinutes(new Date(mid), tz) === prevOff) lo = mid;
          else hi = mid;
        }
        foundDay = new Date(hi);
        nextOff = off;
        break;
      }
    }
    if (!foundDay) {
      nextDstCache[key] = null;
      return null;
    }
    const deltaH = (nextOff - prevOff) / 60;
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const p = getZonedParts(foundDay, tz);
    const res = `DST ${deltaH > 0 ? '+' : ''}${deltaH}h ${months[p.month - 1]} ${p.day}`;
    nextDstCache[key] = res;
    return res;
  }

  function getStatusInfo(localDecimalHour, workStart, workEnd) {
    const ws = workStart !== undefined ? workStart : 9;
    const we = workEnd !== undefined ? workEnd : 18;
    if (localDecimalHour >= ws && localDecimalHour < we) {
      return { cls: 'working', label: 'Working Hours' };
    }
    if ((localDecimalHour >= Math.max(6, ws - 2) && localDecimalHour < ws) || (localDecimalHour >= we && localDecimalHour < Math.min(23, we + 4))) {
      return { cls: 'evening', label: localDecimalHour < ws ? 'Morning' : 'Evening' };
    }
    return { cls: 'sleeping', label: 'Sleeping' };
  }

  function getSpectrumBand(localHour, workStart, workEnd) {
    const ws = workStart !== undefined ? workStart : 9;
    const we = workEnd !== undefined ? workEnd : 18;
    if (localHour >= ws && localHour < we) return 'band-work';
    if (localHour >= Math.max(5, ws - 3) && localHour < ws - 1) return 'band-dawn';
    if (localHour === ws - 1) return 'band-morning';
    if (localHour >= we && localHour < Math.min(22, we + 2)) return 'band-dusk';
    if (localHour >= Math.min(22, we + 2) && localHour < Math.min(24, we + 4)) return 'band-late';
    return 'band-night';
  }

  /* ========================================================================
     Astronomical Solar Daylight Arc Calculator & SVG Renderer
     ======================================================================== */
  function computeSolarData(lat, lon, dateObj, offsetMin) {
    const startOfYear = Date.UTC(dateObj.getUTCFullYear(), 0, 0);
    const dayOfYear = Math.floor((dateObj.getTime() - startOfYear) / 86400000);
    const rad = Math.PI / 180;
    const B = (2 * Math.PI / 365) * (dayOfYear - 81);
    const decl = 23.44 * rad * Math.sin(B);
    const eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);

    const solarNoon = 12 + (offsetMin - lon * 4 - eot) / 60;
    const latRad = lat * rad;
    let cosH = (Math.cos(90.833 * rad) - Math.sin(latRad) * Math.sin(decl)) / (Math.cos(latRad) * Math.cos(decl));
    cosH = Math.max(-0.985, Math.min(0.985, cosH));
    const halfDay = (Math.acos(cosH) / rad) / 15;
    const sunrise = ((solarNoon - halfDay) % 24 + 24) % 24;
    const sunset = ((solarNoon + halfDay) % 24 + 24) % 24;
    const daylightHours = halfDay * 2;
    const cosAtRise = Math.cos((halfDay / 12) * Math.PI);

    return { solarNoon, sunrise, sunset, halfDay, daylightHours, cosAtRise };
  }

  function buildSolarArcSVG(lat, lon, dateObj, offsetMin, localDecHour, options) {
    const opts = options || {};
    const W = opts.width || 112;
    const H = opts.height || 44;
    const padX = opts.padX || 6;
    const horizonY = Math.round(H * 0.66);
    const dayAmp = Math.round(H * 0.46);
    const nightAmp = Math.round(H * 0.24);
    const uid = opts.uid || 's';

    const solar = computeSolarData(lat, lon, dateObj, offsetMin);

    function pointForHour(h) {
      const x = padX + (h / 24) * (W - padX * 2);
      const raw = Math.cos(((h - solar.solarNoon) / 12) * Math.PI);
      let y;
      if (raw >= solar.cosAtRise) {
        const norm = (raw - solar.cosAtRise) / Math.max(0.05, 1 - solar.cosAtRise);
        y = horizonY - norm * dayAmp;
      } else {
        const norm = (raw - solar.cosAtRise) / Math.max(0.05, 1 + solar.cosAtRise);
        y = horizonY - norm * nightAmp;
      }
      return { x, y, isDay: raw >= solar.cosAtRise };
    }

    const steps = 48;
    const allPts = [];
    for (let i = 0; i <= steps; i++) {
      const h = (i / steps) * 24;
      allPts.push(pointForHour(h));
    }

    // Build full night baseline curve (dashed) & daytime illuminated segments
    const fullPath = allPts
      .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
      .join(' ');

    // Build contiguous daytime path + fill polygon above horizon
    const daySegments = [];
    let currentSeg = [];
    for (let i = 0; i < allPts.length; i++) {
      if (allPts[i].isDay) {
        currentSeg.push(allPts[i]);
      } else if (currentSeg.length > 0) {
        daySegments.push(currentSeg);
        currentSeg = [];
      }
    }
    if (currentSeg.length > 0) daySegments.push(currentSeg);

    let dayFillHtml = '';
    let dayStrokeHtml = '';
    daySegments.forEach((seg) => {
      if (seg.length < 2) return;
      const strokeD = seg
        .map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
        .join(' ');
      const firstX = seg[0].x.toFixed(1);
      const lastX = seg[seg.length - 1].x.toFixed(1);
      const fillD = `${strokeD} L${lastX},${horizonY} L${firstX},${horizonY} Z`;
      dayFillHtml += `<path d="${fillD}" fill="var(--solar-day-fill)" />`;
      dayStrokeHtml += `<path d="${strokeD}" fill="none" stroke="var(--solar-day-arc)" stroke-width="${opts.large ? 2.2 : 1.7}" stroke-linecap="round" />`;
    });

    const cur = pointForHour(((localDecHour % 24) + 24) % 24);
    const orbR = opts.large ? 6.5 : 4.2;
    const glowR = opts.large ? 15 : 9.5;
    let orbHtml;
    if (cur.isDay) {
      orbHtml = `
        <circle cx="${cur.x.toFixed(1)}" cy="${cur.y.toFixed(1)}" r="${glowR}" fill="var(--solar-sun-glow)" />
        <circle cx="${cur.x.toFixed(1)}" cy="${cur.y.toFixed(1)}" r="${orbR}" fill="var(--solar-sun)" stroke="var(--bg-elevated)" stroke-width="1.3" />
      `;
    } else {
      const mx = cur.x;
      const my = cur.y;
      const r = orbR;
      orbHtml = `
        <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(r + 3.5).toFixed(1)}" fill="rgba(148,163,184,0.16)" />
        <path d="M ${(mx + r * 0.25).toFixed(1)} ${(my - r * 0.9).toFixed(1)} A ${r} ${r} 0 1 0 ${(mx + r * 0.25).toFixed(1)} ${(my + r * 0.9).toFixed(1)} A ${(r * 0.72).toFixed(1)} ${(r * 0.72).toFixed(1)} 0 1 1 ${(mx + r * 0.25).toFixed(1)} ${(my - r * 0.9).toFixed(1)} Z" fill="var(--solar-moon)" />
      `;
    }

    const svg = `
      <svg class="${opts.large ? 'city-solar-svg' : 'solar-arc-svg'}" viewBox="0 0 ${W} ${H}" aria-hidden="true" data-uid="${uid}">
        <line x1="${padX}" y1="${horizonY}" x2="${W - padX}" y2="${horizonY}" stroke="var(--solar-horizon)" stroke-width="1" />
        <path d="${fullPath}" fill="none" stroke="var(--solar-night-arc)" stroke-width="${opts.large ? 1.5 : 1.15}" stroke-dasharray="2.5 2.5" />
        ${dayFillHtml}
        ${dayStrokeHtml}
        ${orbHtml}
      </svg>
    `;

    return { svg, solar, isDay: cur.isDay };
  }

  /* ========================================================================
     Golden Overlap & Best Compromise Calculator
     ======================================================================== */
  function computeOverlap(cities, refMidnightUTC, durationMin, workStart, workEnd) {
    const ws = workStart !== undefined ? workStart : 9;
    const we = workEnd !== undefined ? workEnd : 18;
    const slotCount = 48; // 30-min slots across the reference city's 24h day
    const overlapHalfHours = [];
    let bestCompromiseMin = ws * 60;
    let bestScore = Infinity;

    const overlapHoursSet = new Set();

    for (let s = 0; s < slotCount; s++) {
      const m = s * 30;
      const slotDate = new Date(refMidnightUTC + m * 60000);
      let allWorking = true;
      let totalPenalty = 0;

      for (let c = 0; c < cities.length; c++) {
        const p = getZonedParts(slotDate, cities[c].tz);
        const dec = p.hour + p.minute / 60;
        const endDec = dec + durationMin / 60;

        if (!(dec >= ws && dec < we)) {
          allWorking = false;
        }

        // Discomfort score considering start + end of meeting
        const midDec = (dec + Math.min(24, endDec)) / 2;
        if (dec >= ws && endDec <= we) {
          totalPenalty += 0;
        } else if (dec >= ws - 1 && endDec <= we + 1.5) {
          totalPenalty += 1.2;
        } else if (dec >= ws - 2 && endDec <= we + 3) {
          totalPenalty += 3.5;
        } else if (midDec >= 6 && midDec <= 22.5) {
          totalPenalty += 8;
        } else {
          totalPenalty += 22;
        }
      }

      if (allWorking) {
        overlapHalfHours.push(m);
        overlapHoursSet.add(Math.floor(m / 60));
      }
      if (totalPenalty < bestScore) {
        bestScore = totalPenalty;
        bestCompromiseMin = m;
      }
    }

    // Group contiguous overlap runs and choose longest
    let bestRun = [];
    let run = [];
    for (let i = 0; i < overlapHalfHours.length; i++) {
      if (run.length === 0 || overlapHalfHours[i] === run[run.length - 1] + 30) {
        run.push(overlapHalfHours[i]);
      } else {
        if (run.length > bestRun.length) bestRun = run;
        run = [overlapHalfHours[i]];
      }
    }
    if (run.length > bestRun.length) bestRun = run;

    if (bestRun.length >= 1) {
      const startMin = bestRun[0];
      const endMin = bestRun[bestRun.length - 1] + 30;
      const hoursLen = (endMin - startMin) / 60;
      return {
        hasGolden: true,
        startMin,
        endMin,
        hoursLen,
        snapMin: startMin,
        overlapHoursSet
      };
    }

    return {
      hasGolden: false,
      startMin: bestCompromiseMin,
      endMin: bestCompromiseMin + durationMin,
      hoursLen: 0,
      snapMin: bestCompromiseMin,
      overlapHoursSet
    };
  }

  /* ========================================================================
     Toast Notification Helper
     ======================================================================== */
  let toastTimer = null;
  function showToast(msg) {
    let el = document.getElementById('qj-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'qj-toast';
      el.className = 'toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
    }, 2600);
  }

  /* ========================================================================
     Theme Manager (localStorage key: qj_theme)
     ======================================================================== */
  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    const sunIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
    const moonIcon = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;

    function apply(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      if (btn) {
        btn.innerHTML = theme === 'dark' ? sunIcon : moonIcon;
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      }
    }

    const saved = localStorage.getItem('qj_theme');
    const initial = saved === 'dark' ? 'dark' : 'light';
    apply(initial);

    if (btn) {
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
        const next = cur === 'dark' ? 'light' : 'dark';
        localStorage.setItem('qj_theme', next);
        apply(next);
      });
    }
  }

  /* ========================================================================
     Interactive Multi-City Daylight Studio & Notion Calendar Scrubber
     ======================================================================== */
  let studioAPI = null;

  function initStudio() {
    const root = document.getElementById('qj-studio');
    if (!root || CITIES.length === 0) return;

    const rawInitial = (root.getAttribute('data-initial-cities') || 'san-francisco,london,tokyo')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => CITY_MAP[s]);

    const state = {
      slugs: rawInitial.length ? rawInitial : ['san-francisco', 'london', 'tokyo'],
      mode: 'live', // 'live' | 'scrubbed'
      use24h: localStorage.getItem('qj_hour24') === '1',
      durationMin: 60,
      workStart: 9,
      workEnd: 18,
      dateStr: '',
      refMinutes: 540,
      lastOverlap: null,
      pickerOpen: false
    };

    function syncDateToNow() {
      const refCity = CITY_MAP[state.slugs[0]];
      const p = getZonedParts(new Date(), refCity.tz);
      state.dateStr = `${p.year}-${pad2(p.month)}-${pad2(p.day)}`;
      state.refMinutes = p.hour * 60 + p.minute + p.second / 60;
    }
    syncDateToNow();

    // Hydrate shareable board URL params (?z=..., ?m=..., ?d=..., ?w=9-18)
    try {
      const qs = new URLSearchParams(window.location.search);
      if (qs.get('z')) {
        const parsed = qs.get('z').split(',').map((item) => {
          const t = item.trim();
          if (CITY_MAP[t]) return t;
          if (TZ_TO_SLUG[t]) return TZ_TO_SLUG[t];
          return null;
        }).filter(Boolean);
        if (parsed.length) state.slugs = parsed.slice(0, 6);
      }
      if (qs.get('w') && /^\d+-\d+$/.test(qs.get('w'))) {
        const [ws, we] = qs.get('w').split('-').map((n) => parseInt(n, 10));
        if (ws >= 5 && we <= 23 && we > ws) { state.workStart = ws; state.workEnd = we; }
      }
      if (qs.get('d')) {
        const dur = parseInt(qs.get('d'), 10);
        if ([30, 45, 60].includes(dur)) state.durationMin = dur;
      }
      if (qs.get('date') && /^\d{4}-\d{2}-\d{2}$/.test(qs.get('date'))) {
        state.dateStr = qs.get('date');
      }
      if (qs.has('m')) {
        const m = parseInt(qs.get('m'), 10);
        if (!isNaN(m) && m >= 0 && m < 1440) {
          state.mode = 'scrubbed';
          state.refMinutes = m;
        }
      }
    } catch (_) {}

    // DOM references
    const livePillBtn = document.getElementById('studio-live-pill');
    const fmt12Btn = document.getElementById('fmt-12h');
    const fmt24Btn = document.getElementById('fmt-24h');
    const dateInput = document.getElementById('studio-date-input');
    const workHoursSelect = document.getElementById('work-hours-select');
    const shareBoardBtn = document.getElementById('share-board-btn');
    const legendWorkLbl = document.getElementById('legend-work-lbl');
    const presetContainer = document.getElementById('studio-presets');
    const swapBtn = document.getElementById('studio-swap-btn');
    const addCityBtn = document.getElementById('add-city-btn');
    const pickerPopover = document.getElementById('city-picker-popover');
    const pickerInput = document.getElementById('picker-search-input');
    const pickerList = document.getElementById('picker-list');
    const overlapSummary = document.getElementById('overlap-summary');
    const overlapBadge = document.getElementById('overlap-badge');
    const overlapText = document.getElementById('overlap-text');
    const copyInviteBtn = document.getElementById('copy-invite-btn');
    const gcalInviteBtn = document.getElementById('gcal-invite-btn');
    const outlookInviteBtn = document.getElementById('outlook-invite-btn');
    const downloadIcsBtn = document.getElementById('download-ics-btn');
    const durBtns = root.querySelectorAll('.dur-btn');
    const axisTicksEl = document.getElementById('axis-ticks');
    const cityRowsEl = document.getElementById('city-rows');
    const scrubberBand = document.getElementById('scrubber-band');
    const scrubberHandle = document.getElementById('scrubber-handle');
    const scrubberHandleTime = document.getElementById('scrubber-handle-time');
    const nowGhostLine = document.getElementById('now-ghost-line');
    const scrubberOverlayTrack = document.getElementById('scrubber-overlay-track');

    function getActiveCities() {
      return state.slugs.map((s) => CITY_MAP[s]).filter(Boolean);
    }

    function getRefMidnightUTC() {
      return getMidnightUTCForLocalDate(state.dateStr, CITY_MAP[state.slugs[0]].tz);
    }

    function getSelectedDateObj() {
      if (state.mode === 'live') return new Date();
      return new Date(getRefMidnightUTC() + Math.round(state.refMinutes) * 60000);
    }

    // Render Preset Pills
    function renderPresets() {
      if (!presetContainer) return;
      const curKey = state.slugs.join(',');
      presetContainer.innerHTML = PRESETS.map((pr, idx) => {
        const isActive = pr.slugs.join(',') === curKey;
        return `<button type="button" class="preset-pill${isActive ? ' active' : ''}" data-preset-idx="${idx}">${pr.label}</button>`;
      }).join('');
    }

    // Render Add City Picker list (ALL 400+ Global IANA Cities!)
    function renderPickerList(query) {
      if (!pickerList) return;
      const q = (query || '').trim().toLowerCase();
      const now = getSelectedDateObj();
      const pool = q ? ALL_CITIES : ALL_CITIES.slice(0, 48);
      const items = pool.filter((c) => {
        if (!q) return true;
        const hay = `${c.name} ${c.country} ${c.iata} ${c.tz} ${c.region} ${(c.aliases || []).join(' ')}`.toLowerCase();
        return hay.includes(q);
      }).slice(0, 60);

      pickerList.innerHTML = items.map((c) => {
        const already = state.slugs.includes(c.slug);
        const p = getZonedParts(now, c.tz);
        const tStr = formatTimeCompact(p.hour, p.minute, state.use24h);
        const offStr = formatUtcOffset(getOffsetMinutes(now, c.tz));
        return `
          <button type="button" class="picker-item${already ? ' disabled' : ''}" data-pick-slug="${c.slug}" ${already ? 'disabled' : ''}>
            <div>
              <div class="picker-item-name">${c.name} ${already ? '✓' : ''}</div>
              <div class="picker-item-sub">${c.country} · ${c.tz} (${offStr})</div>
            </div>
            <div class="picker-item-time">${tStr}</div>
          </button>
        `;
      }).join('') || '<div class="cmdk-empty">No matching global IANA cities</div>';
    }

    // Build structural DOM for city rows & 24h spectrum strips
    function renderStructure() {
      const cities = getActiveCities();
      const refMidnight = getRefMidnightUTC();
      const overlap = computeOverlap(cities, refMidnight, state.durationMin, state.workStart, state.workEnd);
      state.lastOverlap = overlap;
      if (legendWorkLbl) legendWorkLbl.textContent = `Working ${state.workStart}–${state.workEnd}`;
      if (workHoursSelect) workHoursSelect.value = `${state.workStart}-${state.workEnd}`;
      durBtns.forEach((b) => b.classList.toggle('active', parseInt(b.getAttribute('data-dur'), 10) === state.durationMin));

      // Render Axis Ticks (24 cols)
      if (axisTicksEl) {
        let ticksHtml = '';
        for (let h = 0; h < 24; h++) {
          const isOvl = overlap.overlapHoursSet.has(h);
          const showLbl = h % 3 === 0;
          const lbl = showLbl
            ? (state.use24h ? pad2(h) : (h === 0 ? '12a' : h === 12 ? '12p' : h < 12 ? `${h}a` : `${h - 12}p`))
            : (isOvl ? '·' : '');
          ticksHtml += `<div class="axis-tick${isOvl ? ' is-overlap-col' : ''}" title="${isOvl ? 'Golden working-hours overlap' : ''}">${lbl}</div>`;
        }
        axisTicksEl.innerHTML = ticksHtml;
      }

      // Render Overlap Summary Banner
      if (overlapBadge && overlapText) {
        const refStart = new Date(refMidnight + overlap.startMin * 60000);
        const refEnd = new Date(refMidnight + overlap.endMin * 60000);
        const snippets = cities.slice(0, 3).map((c) => {
          const ps = getZonedParts(refStart, c.tz);
          const pe = getZonedParts(refEnd, c.tz);
          const abbr = getTzAbbrev(refStart, c.tz);
          const sTxt = formatTimeCompact(ps.hour, ps.minute, state.use24h);
          const eTxt = formatTimeCompact(pe.hour, pe.minute, state.use24h);
          return `${c.name}: <strong>${sTxt}–${eTxt}</strong> ${abbr}`;
        });

        if (overlap.hasGolden) {
          overlapBadge.className = 'overlap-badge';
          overlapBadge.textContent = `★ Golden Overlap · ${overlap.hoursLen}h`;
          overlapText.innerHTML = `${snippets.join(' · ')} <span class="overlap-hint">Click to snap →</span>`;
        } else {
          overlapBadge.className = 'overlap-badge compromise';
          overlapBadge.textContent = '✦ Best Compromise';
          overlapText.innerHTML = `${snippets.join(' · ')} <span class="overlap-hint">No ${state.workStart}–${state.workEnd} overlap · Click to snap →</span>`;
        }
      }

      // Render City Rows
      if (cityRowsEl) {
        cityRowsEl.innerHTML = cities.map((city, idx) => {
          const isHome = idx === 0;
          let cellsHtml = '';
          for (let h = 0; h < 24; h++) {
            const cellDate = new Date(refMidnight + h * 3600000);
            const p = getZonedParts(cellDate, city.tz);
            const band = getSpectrumBand(p.hour, state.workStart, state.workEnd);
            const isOvl = overlap.overlapHoursSet.has(h);
            const isMid = p.hour === 0 && p.minute === 0;
            const hasHalf = p.minute === 30;
            let mainLbl, subLbl;
            if (state.use24h) {
              mainLbl = pad2(p.hour);
              subLbl = hasHalf ? ':30' : '';
            } else {
              const h12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
              mainLbl = hasHalf ? `${h12}½` : String(h12);
              subLbl = p.hour >= 12 ? 'pm' : 'am';
            }
            cellsHtml += `
              <div class="hour-cell ${band}${isOvl ? ' is-overlap' : ''}${isMid ? ' is-midnight' : ''}" data-ref-hour="${h}" title="${city.name}: ${formatTimeCompact(p.hour, p.minute, state.use24h)} (${p.weekday})">
                ${isMid ? `<span class="hour-day-tag">${p.weekday}</span>` : ''}
                <span class="hour-num">${mainLbl}</span>
                ${subLbl ? `<span class="hour-sub">${subLbl}</span>` : ''}
              </div>
            `;
          }

          return `
            <div class="city-row${isHome ? ' is-home' : ''}" data-city-slug="${city.slug}">
              <div class="city-info-col">
                <div class="city-info-top">
                  <div class="city-name-group">
                    ${city.isDynamic ? `<span class="city-name-link">${city.name}</span>` : `<a class="city-name-link" href="/city/${city.slug}/">${city.name}</a>`}
                    <span class="city-meta-code">${city.isDynamic ? city.tz : `${city.iata} · ${city.countryCode}`}</span>
                  </div>
                  <div class="city-row-controls">
                    ${isHome ? '<span class="home-badge">Ref</span>' : `<button type="button" class="row-icon-btn" data-pin-slug="${city.slug}" title="Set ${city.name} as reference timeline">↑</button>`}
                    ${cities.length > 1 ? `<button type="button" class="row-icon-btn" data-remove-slug="${city.slug}" title="Remove ${city.name}" aria-label="Remove ${city.name}">×</button>` : ''}
                  </div>
                </div>
                <div class="city-clock-solar">
                  <div class="city-clock-block">
                    <div class="city-time-display" data-el="clock">--:--</div>
                    <div class="city-badges-row" data-el="badges"></div>
                  </div>
                  <div class="solar-arc-box" data-el="solar"></div>
                </div>
              </div>
              <div class="spectrum-col">
                <div class="spectrum-track" data-spectrum-track="1" role="slider" aria-label="Scrub time across ${city.name}" tabindex="0">
                  ${cellsHtml}
                  <div class="row-scrub-marker" data-el="row-marker"></div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      renderPresets();
      updateDynamicValues();
    }

    // High-frequency update: updates clocks, badges, Solar SVG orbs, and Ghost Scrubber position
    function updateDynamicValues() {
      const cities = getActiveCities();
      if (!cities.length) return;

      const refCity = cities[0];
      const now = new Date();

      if (state.mode === 'live') {
        const pNow = getZonedParts(now, refCity.tz);
        const todayStr = `${pNow.year}-${pad2(pNow.month)}-${pad2(pNow.day)}`;
        if (todayStr !== state.dateStr) {
          state.dateStr = todayStr;
          if (dateInput) dateInput.value = state.dateStr;
          renderStructure();
          return;
        }
        state.refMinutes = pNow.hour * 60 + pNow.minute + pNow.second / 60;
      }

      const refMidnight = getRefMidnightUTC();
      const selDate = getSelectedDateObj();
      const refParts = getZonedParts(selDate, refCity.tz);

      // Update Live Pill
      if (livePillBtn) {
        if (state.mode === 'live') {
          livePillBtn.classList.remove('is-scrubbed');
          livePillBtn.innerHTML = `<span class="live-dot"></span><span>Live IANA Clock</span>`;
        } else {
          livePillBtn.classList.add('is-scrubbed');
          livePillBtn.innerHTML = `<span class="live-dot"></span><span>Scrubbed · Reset to Live</span>`;
        }
      }

      if (dateInput && dateInput.value !== state.dateStr) {
        dateInput.value = state.dateStr;
      }

      // Position Notion-Calendar Ghost Scrubber Band & Handle
      const clampedMin = Math.max(0, Math.min(1439, state.refMinutes));
      const leftPct = (clampedMin / 1440) * 100;
      const widthPct = Math.min(100 - leftPct, (state.durationMin / 1440) * 100);

      if (scrubberBand) {
        scrubberBand.style.left = `${leftPct.toFixed(3)}%`;
        scrubberBand.style.width = `${Math.max(1.2, widthPct).toFixed(3)}%`;
      }

      if (scrubberHandleTime) {
        const startStr = formatTimeCompact(refParts.hour, refParts.minute, state.use24h);
        const endDate = new Date(selDate.getTime() + state.durationMin * 60000);
        const endParts = getZonedParts(endDate, refCity.tz);
        const endStr = formatTimeCompact(endParts.hour, endParts.minute, state.use24h);
        scrubberHandleTime.textContent = state.mode === 'live'
          ? `Now · ${startStr}`
          : `${startStr}–${endStr}`;
      }

      // Keep scrubber handle inside horizontal bounds visually
      if (scrubberHandle) {
        if (leftPct < 8) scrubberHandle.style.transform = 'translateX(-12%)';
        else if (leftPct > 88) scrubberHandle.style.transform = 'translateX(-88%)';
        else scrubberHandle.style.transform = 'translateX(-50%)';
      }

      // Faint "Now" line when scrubbed away from live
      if (nowGhostLine) {
        const nowMin = (now.getTime() - refMidnight) / 60000;
        if (state.mode === 'scrubbed' && nowMin >= 0 && nowMin <= 1440) {
          nowGhostLine.style.left = `${((nowMin / 1440) * 100).toFixed(3)}%`;
          nowGhostLine.classList.add('visible');
        } else {
          nowGhostLine.classList.remove('visible');
        }
      }

      // Update each city row's clock, badges, solar arc, and mobile marker
      const rowEls = cityRowsEl ? cityRowsEl.querySelectorAll('.city-row') : [];
      rowEls.forEach((rowEl, idx) => {
        const city = cities[idx];
        if (!city) return;
        const p = getZonedParts(selDate, city.tz);
        const offMin = getOffsetMinutes(selDate, city.tz);
        const abbr = getTzAbbrev(selDate, city.tz);
        const dst = isDSTActive(selDate, city.tz);
        const dayDiff = getDayDiff(p, refParts);
        const decHour = p.hour + p.minute / 60;
        const status = getStatusInfo(decHour, state.workStart, state.workEnd);
        const nextDst = getNextDSTTransition(city.tz, selDate);

        const tp = formatTimeParts(p.hour, p.minute, p.second, state.use24h, state.mode === 'live');
        const clockEl = rowEl.querySelector('[data-el="clock"]');
        if (clockEl) {
          clockEl.innerHTML = `${tp.hm}${tp.sec ? `<span class="city-time-sec">${tp.sec}</span>` : ''}${tp.ampm ? `<span class="city-time-ampm">${tp.ampm}</span>` : ''}`;
        }

        const badgesEl = rowEl.querySelector('[data-el="badges"]');
        if (badgesEl) {
          const dayLbl = dayDiff === 0 ? 'Today' : dayDiff > 0 ? `+${dayDiff} day` : `${dayDiff} day`;
          const dayCls = dayDiff > 0 ? 'plus' : dayDiff < 0 ? 'minus' : '';
          badgesEl.innerHTML = `
            <span class="tz-pill">${abbr} · ${formatUtcOffset(offMin)}</span>
            ${dst ? '<span class="dst-pill" title="Daylight Saving Time active">DST</span>' : ''}
            ${nextDst ? `<span class="dst-next-pill" title="Upcoming clock transition">${nextDst}</span>` : ''}
            <span class="day-shift-pill ${dayCls}">${dayLbl}</span>
            <span class="status-pill ${status.cls}"><span class="s-dot"></span>${status.label}</span>
          `;
        }

        const solarEl = rowEl.querySelector('[data-el="solar"]');
        if (solarEl) {
          const arc = buildSolarArcSVG(city.lat, city.lon, selDate, offMin, decHour, { uid: city.slug });
          const riseTxt = formatDecimalHour(arc.solar.sunrise, true);
          const setTxt = formatDecimalHour(arc.solar.sunset, true);
          solarEl.innerHTML = `${arc.svg}<div class="solar-arc-meta"><span>☀ ${riseTxt}</span><span>☾ ${setTxt}</span></div>`;
        }

        const markerEl = rowEl.querySelector('[data-el="row-marker"]');
        if (markerEl) {
          markerEl.style.left = `${leftPct.toFixed(2)}%`;
          markerEl.style.width = `${Math.max(2, widthPct).toFixed(2)}%`;
        }
      });
    }

    // Scrubbing helper (pointer X -> 15-min snapped refMinutes)
    function scrubToClientX(clientX, referenceRect) {
      const rect = referenceRect;
      if (!rect || rect.width <= 0) return;
      const ratio = Math.max(0, Math.min(0.999, (clientX - rect.left) / rect.width));
      const rawMin = ratio * 1440;
      const snapped = Math.max(0, Math.min(1425, Math.round(rawMin / 15) * 15));
      state.mode = 'scrubbed';
      state.refMinutes = snapped;
      updateDynamicValues();
    }

    let draggingRect = null;
    function startScrub(e, trackEl) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      const firstTrack = trackEl || (cityRowsEl && cityRowsEl.querySelector('[data-spectrum-track]'));
      if (!firstTrack) return;
      draggingRect = firstTrack.getBoundingClientRect();
      document.body.classList.add('is-scrubbing');
      scrubToClientX(e.clientX, draggingRect);

      function onMove(ev) {
        if (!draggingRect) return;
        scrubToClientX(ev.clientX, draggingRect);
      }
      function onUp() {
        draggingRect = null;
        document.body.classList.remove('is-scrubbing');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        window.removeEventListener('pointercancel', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
    }

    if (scrubberHandle) {
      scrubberHandle.addEventListener('pointerdown', (e) => {
        const rectTrack = scrubberOverlayTrack && scrubberOverlayTrack.offsetWidth > 0
          ? scrubberOverlayTrack
          : cityRowsEl.querySelector('[data-spectrum-track]');
        startScrub(e, rectTrack);
      });
    }

    if (cityRowsEl) {
      cityRowsEl.addEventListener('pointerdown', (e) => {
        const track = e.target.closest('[data-spectrum-track]');
        if (track) {
          startScrub(e, track);
        }
      });

      cityRowsEl.addEventListener('click', (e) => {
        const removeBtn = e.target.closest('[data-remove-slug]');
        if (removeBtn) {
          const slug = removeBtn.getAttribute('data-remove-slug');
          if (state.slugs.length > 1) {
            state.slugs = state.slugs.filter((s) => s !== slug);
            renderStructure();
          }
          return;
        }
        const pinBtn = e.target.closest('[data-pin-slug]');
        if (pinBtn) {
          const slug = pinBtn.getAttribute('data-pin-slug');
          state.slugs = [slug, ...state.slugs.filter((s) => s !== slug)];
          if (state.mode === 'live') syncDateToNow();
          renderStructure();
          showToast(`Reference timeline set to ${CITY_MAP[slug].name}`);
        }
      });

      // Keyboard nudging on focused spectrum strip
      cityRowsEl.addEventListener('keydown', (e) => {
        if (!e.target.closest('[data-spectrum-track]')) return;
        const step = e.shiftKey ? 60 : 15;
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          state.mode = 'scrubbed';
          state.refMinutes = Math.min(1425, Math.round(state.refMinutes / 15) * 15 + step);
          updateDynamicValues();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          state.mode = 'scrubbed';
          state.refMinutes = Math.max(0, Math.round(state.refMinutes / 15) * 15 - step);
          updateDynamicValues();
        }
      });
    }

    // Presets Click
    if (presetContainer) {
      presetContainer.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-preset-idx]');
        if (!btn) return;
        const pr = PRESETS[parseInt(btn.getAttribute('data-preset-idx'), 10)];
        if (!pr) return;
        state.slugs = pr.slugs.slice();
        if (state.mode === 'live') syncDateToNow();
        renderStructure();
      });
    }

    // Swap Order Button
    if (swapBtn) {
      swapBtn.addEventListener('click', () => {
        if (state.slugs.length < 2) return;
        const first = state.slugs[0];
        state.slugs[0] = state.slugs[1];
        state.slugs[1] = first;
        if (state.mode === 'live') syncDateToNow();
        renderStructure();
      });
    }

    // Live Reset Pill
    if (livePillBtn) {
      livePillBtn.addEventListener('click', () => {
        state.mode = 'live';
        syncDateToNow();
        renderStructure();
        showToast('Synced to live IANA clocks');
      });
    }

    // 12h / 24h Toggle
    function syncFormatBtns() {
      if (fmt12Btn) fmt12Btn.classList.toggle('active', !state.use24h);
      if (fmt24Btn) fmt24Btn.classList.toggle('active', state.use24h);
    }
    syncFormatBtns();
    if (fmt12Btn) {
      fmt12Btn.addEventListener('click', () => {
        state.use24h = false;
        localStorage.setItem('qj_hour24', '0');
        syncFormatBtns();
        renderStructure();
      });
    }
    if (fmt24Btn) {
      fmt24Btn.addEventListener('click', () => {
        state.use24h = true;
        localStorage.setItem('qj_hour24', '1');
        syncFormatBtns();
        renderStructure();
      });
    }

    // Date Picker
    if (dateInput) {
      dateInput.value = state.dateStr;
      dateInput.addEventListener('change', () => {
        if (!dateInput.value) return;
        state.dateStr = dateInput.value;
        state.mode = 'scrubbed';
        renderStructure();
      });
    }

    // Overlap Summary Click -> Snap Scrubber to Golden Overlap!
    if (overlapSummary) {
      overlapSummary.addEventListener('click', () => {
        if (!state.lastOverlap) return;
        state.mode = 'scrubbed';
        state.refMinutes = state.lastOverlap.snapMin;
        updateDynamicValues();
        showToast(state.lastOverlap.hasGolden
          ? 'Snapped scrubber to Golden Overlap window'
          : 'Snapped scrubber to Best Compromise slot');
      });
    }

    // Duration Selector (30m / 45m / 60m)
    durBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const dur = parseInt(btn.getAttribute('data-dur'), 10);
        if (!dur) return;
        state.durationMin = dur;
        durBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderStructure();
      });
    });

    // Add City Popover
    function setPickerOpen(open) {
      state.pickerOpen = open;
      if (!pickerPopover) return;
      pickerPopover.classList.toggle('open', open);
      if (open) {
        if (pickerInput) {
          pickerInput.value = '';
          pickerInput.focus();
        }
        renderPickerList('');
      }
    }

    if (addCityBtn) {
      addCityBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setPickerOpen(!state.pickerOpen);
      });
    }
    if (pickerInput) {
      pickerInput.addEventListener('input', () => renderPickerList(pickerInput.value));
    }
    if (pickerList) {
      pickerList.addEventListener('click', (e) => {
        const item = e.target.closest('[data-pick-slug]');
        if (!item || item.disabled) return;
        const slug = item.getAttribute('data-pick-slug');
        if (!state.slugs.includes(slug)) {
          state.slugs.push(slug);
          setPickerOpen(false);
          renderStructure();
          showToast(`Added ${CITY_MAP[slug].name} to timeline`);
        }
      });
    }
    document.addEventListener('click', (e) => {
      if (state.pickerOpen && pickerPopover && !pickerPopover.contains(e.target) && e.target !== addCityBtn) {
        setPickerOpen(false);
      }
    });

    // Copy Multi-TZ Meeting Invite
    function buildInviteDetails() {
      const cities = getActiveCities();
      const startDate = getSelectedDateObj();
      // Round to clean minute when in live mode
      const cleanStart = new Date(Math.floor(startDate.getTime() / 60000) * 60000);
      const cleanEnd = new Date(cleanStart.getTime() + state.durationMin * 60000);
      const refParts = getZonedParts(cleanStart, cities[0].tz);
      const dateHeading = getLongDateFormatter(cities[0].tz).format(cleanStart);

      const lines = cities.map((c) => {
        const ps = getZonedParts(cleanStart, c.tz);
        const pe = getZonedParts(cleanEnd, c.tz);
        const abbr = getTzAbbrev(cleanStart, c.tz);
        const utc = formatUtcOffset(getOffsetMinutes(cleanStart, c.tz));
        const diff = getDayDiff(ps, refParts);
        const shift = diff === 0 ? '' : diff > 0 ? ` (+${diff} day)` : ` (${diff} day)`;
        return `• ${c.name}: ${formatTimeCompact(ps.hour, ps.minute, state.use24h)} – ${formatTimeCompact(pe.hour, pe.minute, state.use24h)} ${abbr} (${utc})${shift}`;
      });

      const title = `Sync: ${cities.map((c) => c.name).join(' / ')}`;
      const text = [
        `📅 ${title} (${state.durationMin} min) — ${dateHeading}`,
        ...lines,
        `Planned with QingJiao Time · ${window.location.href}`
      ].join('\n');

      return { cleanStart, cleanEnd, title, text, lines };
    }

    if (copyInviteBtn) {
      copyInviteBtn.addEventListener('click', () => {
        const { text } = buildInviteDetails();
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            showToast(`Copied ${state.slugs.length}-city invite (${state.durationMin}m)`);
          }).catch(() => fallbackCopy(text));
        } else {
          fallbackCopy(text);
        }
      });
    }

    function fallbackCopy(text) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`Copied ${state.slugs.length}-city invite (${state.durationMin}m)`);
      } catch (_) {
        showToast('Unable to copy automatically');
      }
      document.body.removeChild(ta);
    }

    // Download Real RFC-5545 .ics Calendar File
    function toIcsUtc(d) {
      return `${d.getUTCFullYear()}${pad2(d.getUTCMonth() + 1)}${pad2(d.getUTCDate())}T${pad2(d.getUTCHours())}${pad2(d.getUTCMinutes())}${pad2(d.getUTCSeconds())}Z`;
    }

    function escapeIcsText(str) {
      return String(str)
        .replace(/\\/g, '\\\\')
        .replace(/;/g, '\\;')
        .replace(/,/g, '\\,')
        .replace(/\r?\n/g, '\\n');
    }

    if (downloadIcsBtn) {
      downloadIcsBtn.addEventListener('click', () => {
        const { cleanStart, cleanEnd, title, lines } = buildInviteDetails();
        const nowStamp = toIcsUtc(new Date());
        const uid = `qj-${cleanStart.getTime()}-${Math.random().toString(36).slice(2, 8)}@time.qingjiaolab.com`;
        const desc = `Multi-timezone meeting schedule:\n${lines.join('\n')}\n\nPlanned via QingJiao Time (${window.location.href})`;

        const icsLines = [
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'PRODID:-//QingJiao Time//Solar Daylight Studio//EN',
          'CALSCALE:GREGORIAN',
          'METHOD:PUBLISH',
          'BEGIN:VEVENT',
          `UID:${uid}`,
          `DTSTAMP:${nowStamp}`,
          `DTSTART:${toIcsUtc(cleanStart)}`,
          `DTEND:${toIcsUtc(cleanEnd)}`,
          `SUMMARY:${escapeIcsText(title)}`,
          `DESCRIPTION:${escapeIcsText(desc)}`,
          'STATUS:CONFIRMED',
          'END:VEVENT',
          'END:VCALENDAR'
        ];

        const blob = new Blob([icsLines.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `qingjiao-meeting-${state.dateStr}.ics`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        showToast(`Downloaded .ics invite (${state.durationMin}m slot)`);
      });
    }

    // Working Hours Selector & Share Board URL
    if (workHoursSelect) {
      workHoursSelect.addEventListener('change', () => {
        const [ws, we] = workHoursSelect.value.split('-').map((n) => parseInt(n, 10));
        if (!isNaN(ws) && !isNaN(we) && we > ws) {
          state.workStart = ws;
          state.workEnd = we;
          renderStructure();
          showToast(`Working hours set to ${ws}:00–${we}:00`);
        }
      });
    }

    function buildBoardShareUrl() {
      const u = new URL(window.location.href);
      u.search = '';
      u.searchParams.set('z', getActiveCities().map((c) => c.tz).join(','));
      u.searchParams.set('w', `${state.workStart}-${state.workEnd}`);
      u.searchParams.set('d', String(state.durationMin));
      if (state.mode === 'scrubbed') {
        u.searchParams.set('date', state.dateStr);
        u.searchParams.set('m', String(Math.round(state.refMinutes)));
      }
      return u.toString();
    }

    if (shareBoardBtn) {
      shareBoardBtn.addEventListener('click', () => {
        const url = buildBoardShareUrl();
        try { window.history.replaceState(null, '', url); } catch (_) {}
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => showToast('Board link copied ✓')).catch(() => fallbackCopy(url));
        } else {
          fallbackCopy(url);
        }
      });
    }

    if (gcalInviteBtn) {
      gcalInviteBtn.addEventListener('click', () => {
        const { cleanStart, cleanEnd, title, lines } = buildInviteDetails();
        const details = `Multi-timezone meeting schedule:\n${lines.join('\n')}\n\nPlanned via QingJiao Time (${buildBoardShareUrl()})`;
        const gUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${toIcsUtc(cleanStart)}/${toIcsUtc(cleanEnd)}&details=${encodeURIComponent(details)}`;
        window.open(gUrl, '_blank', 'noopener,noreferrer');
      });
    }

    if (outlookInviteBtn) {
      outlookInviteBtn.addEventListener('click', () => {
        const { cleanStart, cleanEnd, title, lines } = buildInviteDetails();
        const details = `Multi-timezone meeting schedule:\n${lines.join('\n')}\n\nPlanned via QingJiao Time (${buildBoardShareUrl()})`;
        const oUrl = `https://outlook.live.com/calendar/0/deeplink/compose?path=/calendar/action/compose&rru=addevent&subject=${encodeURIComponent(title)}&startdt=${encodeURIComponent(cleanStart.toISOString())}&enddt=${encodeURIComponent(cleanEnd.toISOString())}&body=${encodeURIComponent(details)}`;
        window.open(oUrl, '_blank', 'noopener,noreferrer');
      });
    }

    // Expose API for Pair Table click-to-scrub & ⌘K dynamic city add
    studioAPI = {
      jumpToRefHour(hour) {
        state.mode = 'scrubbed';
        state.refMinutes = Math.max(0, Math.min(23, hour)) * 60;
        updateDynamicValues();
        root.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showToast(`Scrubbed studio to ${formatTimeCompact(hour, 0, state.use24h)} (${CITY_MAP[state.slugs[0]].name})`);
      },
      addCitySlug(slug) {
        if (!CITY_MAP[slug]) return;
        if (!state.slugs.includes(slug)) {
          state.slugs.push(slug);
          renderStructure();
          showToast(`Added ${CITY_MAP[slug].name} to timeline`);
        }
        root.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };

    renderStructure();

    // Live 1-second ticker
    setInterval(() => {
      if (state.mode === 'live') {
        updateDynamicValues();
      }
    }, 1000);
  }

  /* ========================================================================
     Pair Page: 24-Hour Comparison Table Click-to-Scrub
     ======================================================================== */
  function initPairTableInteraction() {
    const table = document.getElementById('pair-compare-table');
    if (!table) return;
    table.addEventListener('click', (e) => {
      const row = e.target.closest('tr[data-ref-hour]');
      if (!row || !studioAPI) return;
      const h = parseInt(row.getAttribute('data-ref-hour'), 10);
      if (!isNaN(h)) studioAPI.jumpToRefHour(h);
    });
  }

  /* ========================================================================
     Homepage Hub Cards & City Hero Oversized Live Clock + Solar Arc
     ======================================================================== */
  function initSecondaryLiveClocks() {
    const hubClocks = document.querySelectorAll('.hub-live-clock[data-tz]');
    const cityHero = document.getElementById('city-hero-live');

    function tickSecondary() {
      const now = new Date();
      const use24h = localStorage.getItem('qj_hour24') === '1';

      if (hubClocks.length) {
        hubClocks.forEach((el) => {
          const tz = el.getAttribute('data-tz');
          const p = getZonedParts(now, tz);
          const tp = formatTimeParts(p.hour, p.minute, p.second, use24h, false);
          el.textContent = use24h ? tp.hm : `${tp.hm} ${tp.ampm}`;
        });
      }

      if (cityHero) {
        const slug = cityHero.getAttribute('data-city-slug');
        const city = CITY_MAP[slug];
        if (city) {
          const p = getZonedParts(now, city.tz);
          const offMin = getOffsetMinutes(now, city.tz);
          const abbr = getTzAbbrev(now, city.tz);
          const dst = isDSTActive(now, city.tz);
          const tp = formatTimeParts(p.hour, p.minute, p.second, use24h, true);

          const clockEl = document.getElementById('city-hero-clock');
          if (clockEl) {
            clockEl.innerHTML = `${tp.hm}<span style="opacity:0.45">${tp.sec}</span>${tp.ampm ? `<span style="font-size:0.38em;margin-left:8px;opacity:0.68">${tp.ampm}</span>` : ''}`;
          }
          const dateEl = document.getElementById('city-hero-date');
          if (dateEl) {
            dateEl.textContent = `${getLongDateFormatter(city.tz).format(now)} · ${abbr} (${formatUtcOffset(offMin)})${dst ? ' · DST Active' : ''}`;
          }
          const solarWrap = document.getElementById('city-hero-solar');
          if (solarWrap) {
            const dec = p.hour + p.minute / 60;
            const arc = buildSolarArcSVG(city.lat, city.lon, now, offMin, dec, {
              width: 300,
              height: 112,
              padX: 12,
              large: true,
              uid: `hero-${city.slug}`
            });
            const dlH = Math.floor(arc.solar.daylightHours);
            const dlM = Math.round((arc.solar.daylightHours - dlH) * 60);
            solarWrap.innerHTML = `
              ${arc.svg}
              <div class="city-solar-stats">
                <div><div class="solar-stat-k">Sunrise</div><div class="solar-stat-v">${formatDecimalHour(arc.solar.sunrise, use24h)}</div></div>
                <div><div class="solar-stat-k">Daylight</div><div class="solar-stat-v">${dlH}h ${pad2(dlM)}m</div></div>
                <div><div class="solar-stat-k">Sunset</div><div class="solar-stat-v">${formatDecimalHour(arc.solar.sunset, use24h)}</div></div>
              </div>
            `;
          }
        }
      }
    }

    if (hubClocks.length || cityHero) {
      tickSecondary();
      setInterval(tickSecondary, 1000);
    }
  }

  /* ========================================================================
     ⌘K Global Command Palette (All 30 Cities + All 435 Pairs)
     ======================================================================== */
  function initCommandPalette() {
    const backdrop = document.getElementById('cmdk-backdrop');
    const input = document.getElementById('cmdk-input');
    const resultsEl = document.getElementById('cmdk-results');
    const triggers = document.querySelectorAll('[data-open-cmdk]');
    if (!backdrop || !input || !resultsEl) return;

    let allPairs = null;
    let currentItems = [];
    let selectedIdx = 0;

    function ensurePairs() {
      if (allPairs) return allPairs;
      allPairs = [];
      for (let i = 0; i < CITIES.length; i++) {
        for (let j = i + 1; j < CITIES.length; j++) {
          const a = CITIES[i];
          const b = CITIES[j];
          allPairs.push({
            type: 'pair',
            a,
            b,
            url: `/${a.slug}-to-${b.slug}/`,
            title: `${a.name} ↔ ${b.name}`,
            sub: `${a.iata} to ${b.iata} · ${a.country} / ${b.country}`,
            searchA: `${a.name} ${a.slug} ${a.iata} ${a.country} ${(a.aliases || []).join(' ')}`.toLowerCase(),
            searchB: `${b.name} ${b.slug} ${b.iata} ${b.country} ${(b.aliases || []).join(' ')}`.toLowerCase()
          });
        }
      }
      return allPairs;
    }

    function searchItems(rawQuery) {
      const pairs = ensurePairs();
      const q = (rawQuery || '').trim().toLowerCase().replace(/\s*(to|vs|↔|->|-)\s*/g, ' ');
      const tokens = q.split(/\s+/).filter(Boolean);

      if (tokens.length === 0) {
        const featuredPairs = [
          'new-york-to-london',
          'san-francisco-to-london',
          'san-francisco-to-tokyo',
          'new-york-to-tokyo',
          'san-francisco-to-singapore',
          'london-to-sydney'
        ].map((slug) => pairs.find((p) => p.url === `/${slug}/`)).filter(Boolean);

        const topCities = CITIES.slice(0, 6).map((c) => ({
          type: 'city',
          city: c,
          url: `/city/${c.slug}/`,
          title: c.name,
          sub: `${c.country} · ${c.tz}`
        }));

        return { pairs: featuredPairs, cities: topCities, isDefault: true };
      }

      // Match cities (ALL 400+ global IANA cities!)
      const matchedCities = [];
      for (let i = 0; i < ALL_CITIES.length; i++) {
        const c = ALL_CITIES[i];
        const hay = `${c.name} ${c.slug} ${c.iata} ${c.country} ${c.tz} ${c.region} ${(c.aliases || []).join(' ')}`.toLowerCase();
        if (tokens.every((t) => hay.includes(t))) {
          const starts = c.name.toLowerCase().startsWith(tokens[0]) ? 0 : 1;
          matchedCities.push({
            score: starts + (c.isDynamic ? 2 : 0),
            type: c.isDynamic ? 'dynamic-city' : 'city',
            city: c,
            url: c.isDynamic ? '' : `/city/${c.slug}/`,
            title: c.isDynamic ? `+ Add ${c.name} to Studio` : c.name,
            sub: `${c.country} · ${c.tz}`
          });
        }
      }
      matchedCities.sort((x, y) => x.score - y.score);

      // Match pairs (supports 1-token or multi-token in EITHER city order!)
      const matchedPairs = [];
      for (let i = 0; i < pairs.length; i++) {
        const p = pairs[i];
        let matched = false;
        let score = 10;

        if (tokens.length === 1) {
          const t = tokens[0];
          if (p.searchA.includes(t) || p.searchB.includes(t)) {
            matched = true;
            score = (p.a.name.toLowerCase().startsWith(t) || p.b.name.toLowerCase().startsWith(t)) ? 2 : 5;
          }
        } else {
          // Check split across A & B in either direction
          const t0 = tokens[0];
          const rest = tokens.slice(1);
          const fwd = p.searchA.includes(t0) && rest.every((r) => p.searchB.includes(r));
          const rev = p.searchB.includes(t0) && rest.every((r) => p.searchA.includes(r));
          const allCombined = tokens.every((t) => p.searchA.includes(t) || p.searchB.includes(t));
          if (fwd || rev) {
            matched = true;
            score = 0;
          } else if (allCombined) {
            matched = true;
            score = 4;
          }
        }

        if (matched) {
          matchedPairs.push({ ...p, score });
        }
      }
      matchedPairs.sort((x, y) => x.score - y.score);

      return {
        pairs: matchedPairs.slice(0, 12),
        cities: matchedCities.slice(0, 6),
        isDefault: false
      };
    }

    function renderResults(query) {
      const { pairs, cities, isDefault } = searchItems(query);
      const now = new Date();
      const use24h = localStorage.getItem('qj_hour24') === '1';

      currentItems = [];
      let html = '';

      if (pairs.length) {
        html += `<div class="cmdk-group-title">${isDefault ? 'Popular Global Corridors' : `City Pairs (${pairs.length}${pairs.length === 12 ? '+' : ''} matches)`}</div>`;
        pairs.forEach((p) => {
          const idx = currentItems.length;
          currentItems.push(p);
          const offA = getOffsetMinutes(now, p.a.tz);
          const offB = getOffsetMinutes(now, p.b.tz);
          const diffH = (offB - offA) / 60;
          const diffStr = diffH === 0 ? 'Same TZ' : `${diffH > 0 ? '+' : ''}${Number.isInteger(diffH) ? diffH : diffH.toFixed(1)}h`;
          html += `
            <button type="button" class="cmdk-item${idx === selectedIdx ? ' selected' : ''}" data-cmdk-idx="${idx}">
              <div>
                <div class="cmdk-item-title">${p.title}</div>
                <div class="cmdk-item-sub">${p.sub}</div>
              </div>
              <div class="cmdk-item-meta">${diffStr}</div>
            </button>
          `;
        });
      }

      if (cities.length) {
        html += `<div class="cmdk-group-title">${isDefault ? 'Flagship City Clocks' : 'City Clocks'}</div>`;
        cities.forEach((item) => {
          const idx = currentItems.length;
          currentItems.push(item);
          const pt = getZonedParts(now, item.city.tz);
          const tStr = formatTimeCompact(pt.hour, pt.minute, use24h);
          html += `
            <button type="button" class="cmdk-item${idx === selectedIdx ? ' selected' : ''}" data-cmdk-idx="${idx}">
              <div>
                <div class="cmdk-item-title">${item.title}</div>
                <div class="cmdk-item-sub">${item.sub}</div>
              </div>
              <div class="cmdk-item-meta">${tStr}</div>
            </button>
          `;
        });
      }

      if (!currentItems.length) {
        html = `<div class="cmdk-empty">No city or pair matched "${query.replace(/</g, '&lt;')}". Try "sf london", "nyc tokyo", or "zurich".</div>`;
      }

      resultsEl.innerHTML = html;
      selectedIdx = Math.min(selectedIdx, Math.max(0, currentItems.length - 1));
      syncSelectionHighlight();
    }

    function syncSelectionHighlight() {
      const btns = resultsEl.querySelectorAll('.cmdk-item');
      btns.forEach((b, i) => {
        const isSel = i === selectedIdx;
        b.classList.toggle('selected', isSel);
        if (isSel) b.scrollIntoView({ block: 'nearest' });
      });
    }

    function openPalette() {
      backdrop.classList.add('open');
      selectedIdx = 0;
      input.value = '';
      renderResults('');
      setTimeout(() => input.focus(), 10);
    }

    function closePalette() {
      backdrop.classList.remove('open');
    }

    function navigateSelected() {
      const target = currentItems[selectedIdx];
      if (!target) return;
      if (target.type === 'dynamic-city' && studioAPI && target.city) {
        closePalette();
        studioAPI.addCitySlug(target.city.slug);
      } else if (target.url) {
        window.location.href = target.url;
      }
    }

    triggers.forEach((btn) => btn.addEventListener('click', openPalette));

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closePalette();
    });

    input.addEventListener('input', () => {
      selectedIdx = 0;
      renderResults(input.value);
    });

    resultsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmdk-idx]');
      if (!btn) return;
      selectedIdx = parseInt(btn.getAttribute('data-cmdk-idx'), 10);
      navigateSelected();
    });

    resultsEl.addEventListener('mousemove', (e) => {
      const btn = e.target.closest('[data-cmdk-idx]');
      if (!btn) return;
      const idx = parseInt(btn.getAttribute('data-cmdk-idx'), 10);
      if (idx !== selectedIdx) {
        selectedIdx = idx;
        syncSelectionHighlight();
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('open')) closePalette();
        else openPalette();
        return;
      }

      if (!backdrop.classList.contains('open')) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        closePalette();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentItems.length) {
          selectedIdx = (selectedIdx + 1) % currentItems.length;
          syncSelectionHighlight();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentItems.length) {
          selectedIdx = (selectedIdx - 1 + currentItems.length) % currentItems.length;
          syncSelectionHighlight();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        navigateSelected();
      }
    });
  }

  /* ========================================================================
     Boot
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    registerGlobalIANACities();
    initTheme();
    initStudio();
    initPairTableInteraction();
    initSecondaryLiveClocks();
    initCommandPalette();
  });
})();
