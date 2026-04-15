/* ============================================================
   STANDORTE – INTERAKTIVE KARTE (karte3.png + 3D-Pins)
   karte3.png 836×954 · Geografische Projektion:
     x(%) = 9.444 × lon − 48.84
     y(%) = −10.988 × lat + 612.0
   ============================================================ */

const LOCATIONS = [
  {
    id: 'altdorf',
    city: 'Altdorf bei Nürnberg',
    addr: 'Röderstr. 6\n90518 Altdorf bei Nürnberg',
    types: ['kardiologie', 'pneumologie'],
    tel: { kardiologie: '09187 40 97 058', pneumologie: '09187 40 90 310' },
    url: 'http://kardiologie-altdorf.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/1.png',
    x: 61.0, y: 71.5   // 49.38°N 11.36°E (SO von Nürnberg, aufgezogen)
  },
  {
    id: 'augsburg',
    city: 'Augsburg',
    addr: 'Ulmer Straße 160\n86156 Augsburg',
    types: ['kardiologie', 'herzkatheterlabor'],
    tel: { kardiologie: '0821 99 97 43 10', herzkatheterlabor: '0821 99 97 43 10' },
    url: 'https://www.kardiologen-in-augsburg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/KardiologieAugsburg_farbig.png',
    x: 52.5, y: 81.5   // 48.37°N 10.89°E (Augsburg, leicht SW)
  },
  {
    id: 'bad-duerkheim',
    city: 'Bad Dürkheim',
    addr: 'Mannheimer Str. 14\n67098 Bad Dürkheim',
    types: ['kardiologie'],
    tel: { kardiologie: '06322 6 70 47' },
    url: 'https://kardiologie-badduerkheim.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/58.png',
    x: 28.4, y: 68.5   // 49.46°N 8.18°E
  },
  {
    id: 'bad-frankenhausen',
    city: 'Bad Frankenhausen',
    addr: 'Klosterstr. 17\n06567 Bad Frankenhausen',
    types: ['kardiologie'],
    tel: { kardiologie: '034671 52 911' },
    url: 'http://kardiologie-bad-frankenhausen.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/32.png',
    x: 56.0, y: 47.7   // 51.36°N 11.10°E
  },
  {
    id: 'braunschweig',
    city: 'Braunschweig',
    addr: 'Weinbergweg 46\n38106 Braunschweig',
    types: ['kardiologie', 'herzkatheterlabor'],
    tel: { kardiologie: '0531 18054630', herzkatheterlabor: '0531 18 05 46 30' },
    url: 'https://kardiologie-in-braunschweig.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/50.png',
    x: 50.5, y: 37.7   // 52.27°N 10.52°E
  },
  {
    id: 'braunschweig-2',
    city: 'Braunschweig (Innenstadt)',
    addr: 'Steinweg 26\n38100 Braunschweig',
    types: ['kardiologie'],
    tel: { kardiologie: '0531 40 141' },
    url: 'https://kardiologie-in-braunschweig.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/38.png',
    x: 51.8, y: 39.0   // 52.27°N 10.52°E (versetzt)
  },
  {
    id: 'burglengenfeld',
    city: 'Burglengenfeld',
    addr: 'Regensburger Straße 78\n93133 Burglengenfeld',
    types: ['herzkatheterlabor'],
    tel: { herzkatheterlabor: '09187 40 97 058' },
    url: 'https://kardiologie-in-burglengenfeld.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/56.png',
    x: 63.5, y: 74.5   // 49.20°N 12.04°E (Burglengenfeld, nach S gezogen)
  },
  {
    id: 'cham',
    city: 'Cham',
    addr: 'Waldschmidtstraße 1\n93413 Cham',
    types: ['diabetologie'],
    tel: { diabetologie: '09971 76 13 38' },
    url: 'http://diabetologie-cham.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/13.png',
    x: 70.7, y: 71.2   // 49.22°N 12.66°E
  },
  {
    id: 'eppertshausen',
    city: 'Eppertshausen',
    addr: 'Röntgenstraße 14\n64859 Eppertshausen',
    types: ['kardiologie'],
    tel: { kardiologie: '06071 9597780' },
    url: 'https://kardiologie-dieburg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/40.png',
    x: 34.5, y: 63.0   // 49.97°N 8.82°E
  },
  {
    id: 'forchheim',
    city: 'Forchheim',
    addr: 'Dreikirchenstr. 23 · 91301 (Kard.)\nSchützenstr. 3 · 91301 (Pneumo.)',
    types: ['kardiologie', 'pneumologie'],
    tel: { kardiologie: '09191 73 66 964', pneumologie: '09191 25 59' },
    url: 'http://kardiologie-in-forchheim.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/7.png',
    x: 54.5, y: 61.5   // 49.72°N 11.06°E (Forchheim, N von Nürnberg, klar nach N gezogen)
  },
  {
    id: 'friedberg',
    city: 'Friedberg',
    addr: 'Thomas-Dölle-Straße 20\n86316 Friedberg',
    types: ['kardiologie'],
    tel: { kardiologie: '0821 58 95 626' },
    url: 'https://kardiologie-friedberg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/KardiologieFriedberg_farbig.png',
    x: 57.5, y: 80.0   // 48.35°N 10.98°E (Friedberg, O von Augsburg, aufgezogen)
  },
  {
    id: 'furth-im-wald',
    city: 'Furth im Wald',
    addr: 'Dr.-Adam-Voll-Str. 1\n93437 Furth im Wald',
    types: ['diabetologie'],
    tel: { diabetologie: '09973 33 38' },
    url: 'http://diabetologie-furth-im-wald.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/14.png',
    x: 72.5, y: 70.2   // 49.31°N 12.85°E
  },
  {
    id: 'hassloch',
    city: 'Haßloch',
    addr: 'Hans-Böckler-Str. 25\n67454 Haßloch',
    types: ['kardiologie'],
    tel: { kardiologie: '06324 92 94 03' },
    url: 'https://kardiologie-hassloch.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/59.png',
    x: 29.2, y: 69.5   // 49.37°N 8.26°E
  },
  {
    id: 'hersbruck',
    city: 'Hersbruck',
    addr: 'Rudolf-Wetzer-Str. 6\n91217 Hersbruck',
    types: ['kardiologie'],
    tel: { kardiologie: '09151 72 09 940' },
    url: 'https://kardiologie-in-hersbruck.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/20.png',
    x: 62.0, y: 65.5   // 49.51°N 11.43°E (Hersbruck, ONO von Nürnberg, aufgezogen)
  },
  {
    id: 'kleve',
    city: 'Kleve',
    addr: 'Hagsche Straße 30–32\n47533 Kleve',
    types: ['kardiologie'],
    tel: { kardiologie: '02821 58 14 82' },
    url: 'https://kardiologie-in-kleve.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/61.png',
    x: 9.1, y: 42.9    // 51.79°N 6.14°E
  },
  {
    id: 'kummersbruck',
    city: 'Kümmersbruck',
    addr: 'Ellis-Kaut-Straße 1\n92245 Kümmersbruck',
    types: ['kardiologie', 'pneumologie'],
    tel: { kardiologie: '09621 13 433', pneumologie: '09621 13 433' },
    url: 'http://kardiologie-in-amberg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/3.png',
    x: 65.5, y: 67.5   // 49.44°N 11.89°E (Kümmersbruck/Amberg, O von Nürnberg, aufgezogen)
  },
  {
    id: 'neumarkt',
    city: 'Neumarkt i. d. OPf.',
    addr: 'Ringstraße 7\n92318 Neumarkt i. d. OPf.',
    types: ['kardiologie', 'pneumologie'],
    tel: { kardiologie: '09181 26 54 119', pneumologie: '09181 26 54 107' },
    url: 'http://kardiologie-in-neumarkt.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/4.png',
    x: 61.5, y: 74.0   // 49.28°N 11.47°E (Neumarkt, SSO von Nürnberg, aufgezogen)
  },
  {
    id: 'nuernberg',
    city: 'Nürnberg',
    addr: 'Ostendstraße 115\n90482 Nürnberg',
    types: ['kardiologie', 'pneumologie'],
    tel: { kardiologie: '0911 95 99 00', pneumologie: '0911 22 25 40' },
    url: 'http://www.kardiologen-nuernberg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/11.png',
    x: 55.8, y: 68.8   // 49.45°N 11.08°E
  },
  {
    id: 'offenbach',
    city: 'Offenbach am Main',
    addr: 'Berliner Str. 116\n63065 Offenbach am Main',
    types: ['kardiologie', 'herzkatheterlabor', 'herz-ct'],
    tel: { kardiologie: '069 24 75 49 790', herzkatheterlabor: '069 24 75 49 790', 'herz-ct': '069 24 75 49 790' },
    url: 'http://www.kardiologie-in-offenbach.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/33.png',
    x: 33.9, y: 61.5   // 50.10°N 8.76°E
  },
  {
    id: 'pirmasens',
    city: 'Pirmasens',
    addr: 'Bahnhofstr. 37\n66953 Pirmasens',
    types: ['kardiologie'],
    tel: { kardiologie: '06331 12 132' },
    url: 'https://kardiologie-in-pirmasens.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/49.png',
    x: 22.9, y: 71.4   // 49.20°N 7.60°E
  },
  {
    id: 'regensburg',
    city: 'Regensburg',
    addr: 'Am Marktplatz 7\n93152 Nittendorf',
    types: ['kardiologie', 'diabetologie'],
    tel: { kardiologie: '09404 96 25 96', diabetologie: '09404 96 25 96' },
    url: 'https://kardiologe-in-regensburg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/34.png',
    x: 66.0, y: 77.5   // 49.01°N 11.99°E (Regensburg, nach S gezogen)
  },
  {
    id: 'roth',
    city: 'Roth',
    addr: 'Gartenstraße 81c\n91154 Roth',
    types: ['kardiologie'],
    tel: { kardiologie: '09171 82 58 932' },
    url: 'http://kardiologie-in-roth.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/8.png',
    x: 56.5, y: 74.0   // 49.25°N 11.09°E (Roth, direkt S von Nürnberg)
  },
  {
    id: 'rummelsberg',
    city: 'Rummelsberg',
    addr: 'Rummelsberg 65\n90592 Schwarzenbruck',
    types: ['herzkatheterlabor', 'herz-ct'],
    tel: { herzkatheterlabor: '09187 40 97 058', 'herz-ct': '09187 40 97 058' },
    url: 'http://herzkatheter-rummelsberg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/10.png',
    x: 57.5, y: 72.5   // 49.32°N 11.27°E (Rummelsberg/Schwarzenbruck, SSO von Nürnberg)
  },
  {
    id: 'saarbruecken',
    city: 'Saarbrücken',
    addr: 'Europaallee 05\n66113 Saarbrücken',
    types: ['kardiologie', 'herzkatheterlabor'],
    tel: { kardiologie: '0681 30984680', herzkatheterlabor: '0681 30984680' },
    url: 'https://kardiologie-in-saarbruecken.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/55.png',
    x: 17.2, y: 71.1   // 49.23°N 6.99°E
  },
  {
    id: 'schwandorf',
    city: 'Schwandorf',
    addr: 'Breite Str. 20\n92421 Schwandorf',
    types: ['kardiologie'],
    tel: { kardiologie: '09431 4 15 84' },
    url: 'https://www.kardiologie-in-schwandorf.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/51.png',
    x: 68.5, y: 68.0   // 49.33°N 12.11°E (Schwandorf, NO von Burglengenfeld, aufgezogen)
  },
  {
    id: 'suhl',
    city: 'Suhl',
    addr: 'Dörrenbachstraße 22a\n98528 Suhl',
    types: ['kardiologie'],
    tel: { kardiologie: '03681 41 99 98' },
    url: 'http://kardiologie-suhl.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/31.png',
    x: 52.1, y: 55.9   // 50.61°N 10.69°E
  },
  {
    id: 'weissenburg',
    city: 'Weißenburg',
    addr: 'Eichstätter Straße 6\n91781 Weißenburg',
    types: ['kardiologie', 'diabetologie'],
    tel: { kardiologie: '09141 84 38 626', diabetologie: '09141 36 50' },
    url: 'http://kardiologie-weissenburg.de/',
    logo: 'https://sandrockundpartner.de/tn-media/filialen/original/22.png',
    x: 52.5, y: 76.5   // 49.03°N 10.98°E (Weißenburg, S von Roth, nach SW gezogen)
  }
];

/* ── Fachrichtungs-Metadaten ── */
const FACH_META = {
  kardiologie: {
    label: 'Kardiologie', color: '#D63031', dark: '#A02428',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l7.84-7.84a5.5 5.5 0 0 0 1-7.78z" fill="white"/>
      <polyline points="4,13 7,13 8.5,10 10.5,16 12,11 13.5,13 16.5,13 18,10 19.5,13 21,13" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  pneumologie: {
    label: 'Pneumologie', color: '#7C4DBC', dark: '#5A3590',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2v7M12 9l-4 2.2M12 9l4 2.2" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M8 11.2C4 11.2 1.5 14 1.5 17.5 1.5 21 4 22.5 6.5 22c2.5-.5 1.5-4 1.5-7v-3.8z" fill="white" opacity="0.88"/>
      <path d="M16 11.2C20 11.2 22.5 14 22.5 17.5 22.5 21 20 22.5 17.5 22c-2.5-.5-1.5-4-1.5-7v-3.8z" fill="white" opacity="0.88"/>
      <path d="M6 16c-.5 1-.4 2.5.6 3.5" stroke="rgba(0,0,0,0.18)" stroke-width="1" stroke-linecap="round"/>
      <path d="M18 16c.5 1 .4 2.5-.6 3.5" stroke="rgba(0,0,0,0.18)" stroke-width="1" stroke-linecap="round"/>
    </svg>`
  },
  herzkatheterlabor: {
    label: 'Kardiologie + Herzkatheter', color: '#E6B400', dark: '#B08A00',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l7.84-7.84a5.5 5.5 0 0 0 1-7.78z" fill="white" opacity="0.85"/>
      <line x1="12" y1="5.67" x2="12" y2="1.5" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="10" y1="6.9" x2="7.8" y2="3.5" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="14" y1="6.9" x2="16.2" y2="3.5" stroke="white" stroke-width="1.6" stroke-linecap="round"/>
      <line x1="20.5" y1="3" x2="14" y2="12" stroke="white" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="14" cy="12" r="1.8" fill="white"/>
    </svg>`
  },
  diabetologie: {
    label: 'Diabetologie', color: '#E07820', dark: '#B05818',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2.5C12 2.5 5 11.5 5 16a7 7 0 0 0 14 0c0-4.5-7-13.5-7-13.5z" fill="white" opacity="0.9"/>
      <rect x="1.5" y="7" width="3.2" height="3.2" rx="0.6" fill="white" opacity="0.85"/>
      <rect x="19.3" y="7" width="3.2" height="3.2" rx="0.6" fill="white" opacity="0.85"/>
      <rect x="10.4" y="21" width="3.2" height="3.2" rx="0.6" fill="white" opacity="0.85"/>
    </svg>`
  },
  'herz-ct': {
    label: 'Herz-CT', color: '#27AE60', dark: '#1A7A40',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <!-- CT-Gantry-Ring (äußerer Ring) -->
      <circle cx="12" cy="12" r="10" stroke="white" stroke-width="2.8" fill="none"/>
      <!-- Innere Bohrung -->
      <circle cx="12" cy="12" r="5.2" stroke="white" stroke-width="1.4" fill="none" opacity="0.65"/>
      <!-- Röntgenquelle oben (Dot) -->
      <circle cx="12" cy="2.2" r="1.9" fill="white"/>
      <!-- Detektor-Punkte rechts, unten, links -->
      <circle cx="21.8" cy="12" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="12" cy="21.8" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="2.2" cy="12" r="1.5" fill="white" opacity="0.7"/>
      <!-- Kleines Herz in der Mitte -->
      <path d="M12 16c0 0-4-2.6-4-5.2a2.4 2.4 0 0 1 4-1.8 2.4 2.4 0 0 1 4 1.8c0 2.6-4 5.2-4 5.2z" fill="white" opacity="0.9"/>
    </svg>`
  }
};

const TYPE_PRIORITY = ['herzkatheterlabor', 'herz-ct', 'kardiologie', 'diabetologie', 'pneumologie'];

function dominantType(types) {
  for (const t of TYPE_PRIORITY) if (types.includes(t)) return t;
  return types[0];
}

/* ── 3D-Pin SVG ── */
function createPinSVG(color, dark, uid) {
  return `<svg class="pin-svg" viewBox="0 0 26 42" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <radialGradient id="rg-${uid}" cx="38%" cy="32%" r="62%">
        <stop offset="0%"   stop-color="#ffffff" stop-opacity="0.88"/>
        <stop offset="42%"  stop-color="${color}"/>
        <stop offset="100%" stop-color="${dark}"/>
      </radialGradient>
      <radialGradient id="gs-${uid}" cx="50%" cy="50%" r="50%">
        <stop offset="0%"   stop-color="rgba(0,0,0,0.50)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
      </radialGradient>
      <filter id="dp-${uid}" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.2" flood-color="rgba(0,0,0,0.60)"/>
      </filter>
    </defs>
    <!-- Nadel-Schatten -->
    <polygon points="11,20 15,20 13,40" fill="rgba(0,0,0,0.30)" transform="translate(1.5,1.5)"/>
    <!-- Nadel -->
    <polygon points="11,20 15,20 13,40" fill="${dark}"/>
    <!-- Nadelglanz-Linie -->
    <line x1="12.5" y1="20" x2="13" y2="38" stroke="rgba(255,255,255,0.20)" stroke-width="1"/>
    <!-- Kopf-Schatten (weicher Tiefeneffekt) -->
    <circle cx="13" cy="13" r="11.5" fill="${dark}" opacity="0.35" transform="translate(1.5,2)"/>
    <!-- Kopf mit radialem Verlauf -->
    <circle cx="13" cy="13" r="11" fill="url(#rg-${uid})" filter="url(#dp-${uid})"/>
    <!-- Spekulärer Glanzfleck -->
    <ellipse cx="9.2" cy="8.8" rx="3.8" ry="2.4"
             fill="rgba(255,255,255,0.50)"
             transform="rotate(-25,9.2,8.8)"/>
    <!-- Bodenreflexion -->
    <ellipse cx="13" cy="41" rx="5.5" ry="1.6" fill="url(#gs-${uid})"/>
  </svg>`;
}

/* ── Cluster-Spreading: Nadeln in Gruppen auffächern ──
   Nadeln innerhalb von RADIUS_PCT % Abstand werden als Cluster erkannt.
   Jede Nadel dreht sich um ihre Spitze (transform-origin: 50% 100%),
   sodass die Köpfe fächerartig auseinanderspreizen.
*/
function spreadPins() {
  const RADIUS_PCT = 5;    // Abstand (in % der Kartendimension) für Cluster
  const MAX_SPREAD = 60;   // Maximale Gesamtöffnung des Fächers in Grad

  const pins = LOCATIONS.map(loc => ({
    el:   document.querySelector(`.map-pin[data-id="${loc.id}"]`),
    x:    loc.x,
    y:    loc.y,
    tilt: 0
  }));

  // Union-Find für verbundene Komponenten
  const parent = pins.map((_, i) => i);
  function find(i) {
    while (parent[i] !== i) { parent[i] = parent[parent[i]]; i = parent[i]; }
    return i;
  }
  function union(a, b) {
    a = find(a); b = find(b);
    if (a !== b) parent[a] = b;
  }

  for (let i = 0; i < pins.length; i++) {
    for (let j = i + 1; j < pins.length; j++) {
      const dx = pins[i].x - pins[j].x;
      const dy = pins[i].y - pins[j].y;
      if (Math.sqrt(dx * dx + dy * dy) < RADIUS_PCT) union(i, j);
    }
  }

  // Cluster gruppieren
  const groups = {};
  pins.forEach((_, i) => {
    const r = find(i);
    (groups[r] = groups[r] || []).push(i);
  });

  // Tilt pro Cluster vergeben
  Object.values(groups).forEach(group => {
    if (group.length < 2) return;
    // Nach x sortieren → linke Pins kippen links, rechte Pins kippen rechts
    group.sort((a, b) => pins[a].x - pins[b].x);
    const n       = group.length;
    const spread  = Math.min(MAX_SPREAD, 18 * (n - 1));
    group.forEach((idx, pos) => {
      pins[idx].tilt = -spread / 2 + pos * spread / (n - 1);
    });
  });

  // CSS-Variable setzen
  pins.forEach(p => {
    if (p.el) p.el.style.setProperty('--pin-tilt', p.tilt + 'deg');
  });
}

/* ── Pins einsetzen ── */
function buildPins() {
  const overlay = document.getElementById('map-pins');
  if (!overlay) return;

  LOCATIONS.forEach((loc, i) => {
    const dom  = dominantType(loc.types);
    const meta = FACH_META[dom];
    const uid  = `p${i}`;

    const div = document.createElement('div');
    div.className = 'map-pin';
    div.dataset.id = loc.id;
    div.tabIndex = 0;
    div.setAttribute('role', 'button');
    div.setAttribute('aria-label',
      `${loc.city}: ${[...new Set(loc.types.map(t => FACH_META[t].label))].join(', ')}`);
    div.style.left = loc.x + '%';
    div.style.top  = loc.y + '%';
    div.innerHTML  = createPinSVG(meta.color, meta.dark, uid);

    overlay.appendChild(div);
  });

  spreadPins();
}

/* ── Tooltip ── */
function showTooltip(loc, pinEl) {
  const tip = document.getElementById('map-tooltip');
  if (!tip) return;

  // Fachrichtungs-Icons (dedupliziert nach Label)
  const seenLabel = new Set();
  const icons = loc.types
    .map(t => FACH_META[t])
    .filter(m => { if (seenLabel.has(m.label)) return false; seenLabel.add(m.label); return true; })
    .map(m => `
      <div class="tip-icon-wrap" style="--ic:${m.color}" title="${m.label}">
        ${m.icon}
      </div>`)
    .join('');

  // Telefonnummern dedupliziert
  const seenTel = new Set();
  const telHtml = Object.values(loc.tel).filter(n => {
    if (seenTel.has(n)) return false;
    seenTel.add(n); return true;
  }).map(n =>
    `<a class="tip-tel" href="tel:${n.replace(/\s/g,'')}">
       <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
       ${n}
     </a>`
  ).join('');

  // Praxis-Link (optional)
  const urlHtml = loc.url
    ? `<a class="tip-link" href="${loc.url}" target="_blank" rel="noopener">
         <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
         Zur Praxis
       </a>`
    : '';

  tip.innerHTML = `
    <div class="tip-layout">
      <div class="tip-text">
        <div class="tip-city">${loc.city}</div>
        <div class="tip-addr">${loc.addr.replace(/\n/g, '<br>')}</div>
        ${telHtml}
        ${urlHtml}
      </div>
      <div class="tip-icons">${icons}</div>
    </div>
  `;
  tip.classList.add('is-visible');
  positionTooltip(tip, pinEl);
}

function positionTooltip(tip, pinEl) {
  const wrap = document.getElementById('map-img-wrap');
  if (!wrap) return;

  const wR = wrap.getBoundingClientRect();
  const pR = pinEl.getBoundingClientRect();
  const cx = pR.left + pR.width / 2 - wR.left;
  const cy = pR.top - wR.top;

  const tw = tip.offsetWidth  || 230;
  const th = tip.offsetHeight || 130;

  let top  = cy - th - 8;
  if (top < 4) top = cy + pR.height + 8;

  let left = cx - tw / 2;
  if (left < 4) left = 4;
  if (left + tw > wR.width - 4) left = wR.width - tw - 4;

  tip.style.left = left + 'px';
  tip.style.top  = top  + 'px';
}

let _hideTimer = null;
function hideTooltip(delay = 0) {
  clearTimeout(_hideTimer);
  if (delay) {
    _hideTimer = setTimeout(() => {
      document.getElementById('map-tooltip')?.classList.remove('is-visible');
    }, delay);
  } else {
    document.getElementById('map-tooltip')?.classList.remove('is-visible');
  }
}
function cancelHide() { clearTimeout(_hideTimer); }

/* ── Karte ↔ Liste verknüpfen ── */
function initInteractions() {
  // Tooltip bleibt hover-fähig (für klickbare Links)
  const tip = document.getElementById('map-tooltip');
  if (tip) {
    tip.addEventListener('mouseenter', cancelHide);
    tip.addEventListener('mouseleave', () => hideTooltip());
  }

  document.querySelectorAll('.map-pin').forEach(pin => {
    const id  = pin.dataset.id;
    const loc = LOCATIONS.find(l => l.id === id);
    if (!loc) return;
    pin.addEventListener('mouseenter', () => { cancelHide(); activate(id); showTooltip(loc, pin); });
    pin.addEventListener('mouseleave', () => { deactivate(id); hideTooltip(120); });
    pin.addEventListener('focus',      () => { cancelHide(); activate(id); showTooltip(loc, pin); });
    pin.addEventListener('blur',       () => { deactivate(id); hideTooltip(120); });
    pin.addEventListener('touchstart', e => {
      e.preventDefault(); activate(id); showTooltip(loc, pin);
    }, { passive: false });
  });

  document.querySelectorAll('.standorte-list-item').forEach(li => {
    const id  = li.dataset.id;
    const loc = LOCATIONS.find(l => l.id === id);
    const pin = document.querySelector(`.map-pin[data-id="${id}"]`);
    if (!loc || !pin) return;
    li.addEventListener('mouseenter', () => {
      document.querySelectorAll('.map-pin').forEach(p => {
        p.style.opacity = p.dataset.id === id ? '' : '0';
      });
      activate(id);
    });
    li.addEventListener('mouseleave', () => {
      applyFilter();
      deactivate(id);
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#standorte')) hideTooltip();
  });
}

function activate(id) {
  document.querySelector(`.map-pin[data-id="${id}"]`)?.classList.add('is-active');
  const li = document.querySelector(`.standorte-list-item[data-id="${id}"]`);
  if (li) { li.classList.add('is-active'); li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
}

function deactivate(id) {
  document.querySelector(`.map-pin[data-id="${id}"]`)?.classList.remove('is-active');
  document.querySelector(`.standorte-list-item[data-id="${id}"]`)?.classList.remove('is-active');
}

/* ── Sidebar-Liste ── */
function buildList() {
  const list = document.getElementById('standorte-list');
  if (!list) return;

  [...LOCATIONS].sort((a, b) => a.city.localeCompare(b.city, 'de')).forEach(loc => {
    const li = document.createElement('li');
    li.className  = 'standorte-list-item';
    li.dataset.id = loc.id;

    // Wenn HK vorhanden → Kardiologie nicht separat aufführen
    const hasHK = loc.types.includes('herzkatheterlabor') || loc.types.includes('herz-ct');
    const displayTypes = loc.types.filter(t => !(hasHK && t === 'kardiologie'));

    const seenLabel = new Set();
    const icons = displayTypes
      .map(t => FACH_META[t])
      .filter(m => { if (seenLabel.has(m.label)) return false; seenLabel.add(m.label); return true; })
      .map(m => `<div class="list-icon-wrap" style="--ic:${m.color}" title="${m.label}">${m.icon}</div>`)
      .join('');

    const seenTypeLabel = new Set();
    const typeText = displayTypes
      .map(t => FACH_META[t].label)
      .filter(l => { if (seenTypeLabel.has(l)) return false; seenTypeLabel.add(l); return true; })
      .join(' · ');

    const seenT = new Set();
    const firstTel = Object.values(loc.tel).find(n => { seenT.add(n); return true; });
    const telHtml = firstTel
      ? `<a href="tel:${firstTel.replace(/\s/g,'')}" class="list-tel">
           <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.27-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
           ${firstTel}
         </a>`
      : '';

    const linkHtml = loc.url
      ? `<a href="${loc.url}" target="_blank" rel="noopener" class="list-link">
           <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
           Praxis-Website
         </a>`
      : '';

    const logoHtml = loc.logo
      ? `<img class="list-logo" src="${loc.logo}" alt="${loc.city} Logo" loading="lazy">`
      : '';

    li.innerHTML = `
      <div class="list-item-body">
        ${logoHtml}
        <div class="list-item-text">
          <div class="list-city">${loc.city}</div>
          <div class="list-type">${typeText}</div>
          <div class="list-meta">
            ${telHtml}
            ${linkHtml}
          </div>
        </div>
        <div class="list-icons">${icons}</div>
      </div>
    `;
    list.appendChild(li);
  });
}

/* ── Legende mit Filter ── */
// Nur die 4 Haupt-Typen (ohne herz-ct, das visuell mit herzkatheterlabor zusammenfällt)
const LEGEND_TYPES = ['kardiologie', 'herzkatheterlabor', 'pneumologie', 'diabetologie'];
let activeFilter = null;

function buildLegend() {
  const legend = document.getElementById('standorte-legend');
  if (!legend) return;

  LEGEND_TYPES.forEach(type => {
    const m = FACH_META[type];
    const btn = document.createElement('button');
    btn.className = 'legend-filter-btn';
    btn.dataset.type = type;
    btn.style.setProperty('--ic', m.color);
    btn.setAttribute('aria-pressed', 'false');
    btn.title = m.label;
    btn.innerHTML = `
      <span class="legend-icon-wrap">${m.icon}</span>
      <span class="legend-label">${m.label}</span>
    `;
    btn.addEventListener('click', () => toggleFilter(type));
    legend.appendChild(btn);
  });
}

function toggleFilter(type) {
  activeFilter = activeFilter === type ? null : type;

  // Buttons aktualisieren
  document.querySelectorAll('.legend-filter-btn').forEach(btn => {
    const active = activeFilter === btn.dataset.type;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  applyFilter();
}

function applyFilter() {
  // Liste filtern
  document.querySelectorAll('.standorte-list-item').forEach(li => {
    const loc = LOCATIONS.find(l => l.id === li.dataset.id);
    if (!loc) return;
    const match = !activeFilter || loc.types.some(t =>
      t === activeFilter || (activeFilter === 'herzkatheterlabor' && t === 'herz-ct')
    );
    li.style.display = match ? '' : 'none';
  });

  // Pins filtern
  document.querySelectorAll('.map-pin').forEach(pin => {
    const loc = LOCATIONS.find(l => l.id === pin.dataset.id);
    if (!loc) return;
    const match = !activeFilter || loc.types.some(t =>
      t === activeFilter || (activeFilter === 'herzkatheterlabor' && t === 'herz-ct')
    );
    pin.style.opacity = match ? '' : '0.15';
    pin.style.pointerEvents = match ? '' : 'none';
  });
}

function syncSidebarHeight() {
  const img     = document.getElementById('de-map-img');
  const sidebar = document.querySelector('.standorte-sidebar');
  if (!img || !sidebar) return;
  const h = img.getBoundingClientRect().height;
  if (h > 0) sidebar.style.height = h + 'px';
}

document.addEventListener('DOMContentLoaded', () => {
  buildPins();
  buildList();
  buildLegend();
  initInteractions();

  const img = document.getElementById('de-map-img');
  if (img) {
    img.addEventListener('load', syncSidebarHeight);
    if (img.complete) syncSidebarHeight();
  }
  window.addEventListener('resize', syncSidebarHeight);
});
