'use strict';
// Algoritmlabbet: the content and the stations. core.js (stations, stars, sound, quiz, result) is the
// starter's engine; lang.js runs the pseudo-code and records every step.

const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const sv = (n) => Lang.show(n);

// ---------------------------------------------------------------- the quiz
// [question, right answer, three wrong ones, the explanation]
const BANK = [
  ['Vad är en algoritm?', 'En steg-för-steg-beskrivning av hur man löser en uppgift', 'Ett programmeringsspråk', 'En del av datorns hårdvara', 'Ett fel i ett program', 'Ett recept är en algoritm. Ett program är en algoritm skriven så att en dator kan köra den.'],
  ['Vad betyder <code>sekvens</code> i programmering?', 'Instruktionerna körs i ordning, en i taget', 'Något upprepas flera gånger', 'Programmet väljer mellan två vägar', 'Ett värde sparas i minnet', 'Datorn läser uppifrån och ned. Byter du ordning på två rader kan resultatet bli ett annat.'],
  ['Vad gör en <code>om</code>-sats (selektion)?', 'Kör vissa rader bara om ett villkor är sant', 'Upprepar rader tills programmet stängs', 'Skriver ut ett värde', 'Gör om en text till ett tal', 'Villkoret är sant eller falskt. Med annars kan programmet göra något annat när villkoret är falskt.'],
  ['Vad är en loop (iteration)?', 'Rader som upprepas', 'Rader som hoppas över', 'Ett namn på ett värde', 'Ett fel som stoppar programmet', 'upprepa, för och medan är loopar. De gör att du inte behöver skriva samma rad många gånger.'],
  ['Vad är en variabel?', 'Ett namn på ett värde som kan ändras medan programmet kör', 'Ett värde som aldrig ändras', 'En rad som skriver ut text', 'Ett fel i koden', 'poäng = 0 skapar variabeln poäng. poäng = poäng + 1 ändrar den.'],
  ['<code>x = 4</code><br><code>x = x + x</code><br>Vad är x nu?', '8', '4', '16', 'x + x', 'Högersidan räknas först med det gamla värdet: 4 + 4 = 8. Sedan får x det nya värdet.'],
  ['Vad är skillnaden mellan <code>=</code> och <code>==</code>?', '= ger en variabel ett värde, == jämför två värden', 'De betyder samma sak', '== ger ett värde, = jämför', '== används bara för text', 'x = 5 betyder "låt x vara 5". x == 5 frågar "är x lika med 5?" och svarar sant eller falskt.'],
  ['Vad är en funktion?', 'En namngiven bit kod som kan anropas många gånger', 'En variabel som bara innehåller text', 'En loop som aldrig tar slut', 'Ett fel som datorn hittar själv', 'En funktion kan få värden (parametrar) och returnera ett svar, som dubbla(4) som ger 8.'],
  ['En bugg är …', 'ett fel i ett program', 'ett snabbt program', 'en sorts loop', 'en variabel utan värde', 'Att hitta och rätta buggar kallas felsökning. Testa med olika indata för att hitta dem.'],
  ['<code>medan x &lt; 10:</code><br>Inuti loopen ändras aldrig x. x är 3. Vad händer?', 'Loopen tar aldrig slut', 'Loopen körs en gång', 'Loopen körs tio gånger', 'Programmet hoppar över loopen', 'Villkoret 3 < 10 är alltid sant, så loopen fortsätter för evigt. Något i loopen måste ändra x.'],
  ['<code>för i från 1 till 5:</code><br>Hur många gånger körs loopen?', '5', '4', '6', '1', 'i blir 1, 2, 3, 4 och 5 – fem varv. Kolla alltid första och sista värdet.'],
  ['Hur många jämförelser gör bubbelsortering (utan genvägar) på 10 tal?', '45', '10', '100', '20', 'Första varvet 9 jämförelser, sedan 8, 7 … 1. 9 + 8 + … + 1 = 45.'],
  ['Du letar efter ett ord i en sorterad ordlista med 1 000 ord genom att alltid öppna i mitten. Ungefär hur många försök behövs högst?', '10', '500', '100', '1 000', 'Varje försök halverar det som är kvar: 1 000 → 500 → 250 … Efter 10 halveringar är ett ord kvar (2¹⁰ = 1 024). Det kallas binärsökning.'],
  ['Varför är sammanslagningssortering (merge sort) snabbare än bubbelsortering på långa listor?', 'Den delar listan i halvor och behöver mycket färre jämförelser', 'Den jämför bara de första talen', 'Datorn kör den på ett snabbare sätt', 'Den hoppar över tal som är lika', 'Bubbelsortering jämför ungefär n·n/2 gånger. Merge sort ungefär n · log₂(n): för 1 000 tal runt 10 000 i stället för 500 000.'],
  ['En termostat slår på elementet när det är under 20 °C. Vad är termometern i systemet?', 'En sensor', 'Ett ställdon', 'En loop', 'En funktion', 'Sensorn mäter. Programmet bestämmer. Elementet (ett ställdon) gör något i världen.'],
  ['Vilket är ett exempel på <b>reglering</b>?', 'Värmen slås av och på för att hålla 21 °C i rummet', 'En lampa som tänds när du trycker på knappen', 'En text som skrivs ut en gång', 'En robot som går fem steg', 'Vid reglering mäter systemet hela tiden och justerar mot ett börvärde. Lampan med knappen är bara styrning.'],
  ['Vilken ordning har ljusen för bilar i ett svenskt trafikljus?', 'rött → rött och gult → grönt → gult → rött', 'rött → grönt → gult → rött', 'grönt → rött → gult → grönt', 'rött → gult → grönt → rött och gult', 'Rött och gult tillsammans varnar för att det snart blir grönt.'],
  ['Vad är pseudokod?', 'Kod skriven med vanliga ord för att beskriva en algoritm', 'Kod som innehåller ett virus', 'Kod som bara fungerar i Scratch', 'Hemlig kod som inte går att läsa', 'Pseudokod går inte att köra direkt i ett riktigt språk, men den visar tanken – och är lätt att översätta.'],
  ['Scratch är en visuell programmeringsmiljö. Vad är Python?', 'Ett textbaserat programmeringsspråk', 'En sorteringsalgoritm', 'En sensor', 'En sorts dator', 'I Scratch lägger du block. I Python skriver du koden som text, med indrag som i den här appen.'],
  ['<code>tal = 17</code><br>Vad är <code>tal % 5</code>?', '2', '3', '3,4', '12', '% ger resten: 17 = 3 · 5 + 2. Resten är 2. Med % 2 kan man testa om ett tal är jämnt.'],
  ['Programmet ska ge rabatt till alla som är <b>18 eller äldre</b>. Vilket villkor stämmer?', 'ålder >= 18', 'ålder > 18', 'ålder < 18', 'ålder == 17', 'Med > 18 får den som är exakt 18 ingen rabatt. Gränsfallen är där buggar ofta gömmer sig.'],
  ['Vilket är bäst när du ska testa ett program?', 'Testa med vanliga värden och med gränsfall, till exempel 0 och precis på gränsen', 'Testa en gång med ett värde som du vet fungerar', 'Inte testa – det tar för lång tid', 'Bara läsa koden', 'Ett test med ett enda bra värde visar inte att programmet fungerar för allt.'],
  ['<code>funktion f(n):</code><br><code>&nbsp;&nbsp;returnera n * 3</code><br>Vad ger <code>f(f(2))</code>?', '18', '6', '12', '9', 'Först f(2) = 6. Sedan f(6) = 18. Det innersta anropet räknas först.'],
  ['<code>regn = sant</code>, <code>kallt = falskt</code><br>Vad är <code>regn och kallt</code>?', 'falskt', 'sant', 'regn', 'Det går inte att räkna ut', 'och är bara sant när båda delarna är sanna. regn eller kallt hade varit sant.'],
  ['Vad betyder det att en algoritm är <b>effektiv</b>?', 'Den löser uppgiften med få steg, även när indata blir stort', 'Den har många rader kod', 'Den är skriven i Python', 'Den använder många variabler', 'Två algoritmer kan ge samma svar men behöva helt olika många steg. Det märks först när listan blir lång.'],
  ['Ett program för en robot ska följa en svart linje. Vilken sensor behövs?', 'En ljussensor som ser skillnad på svart och vitt', 'En temperatursensor', 'En mikrofon', 'En klocka', 'Ljussensorn läser hur mycket ljus som studsar tillbaka. Programmet svänger åt det håll där linjen är.'],
];

const G = game({ id: 'algoritmlabbet', stations: [
  { id: 'trace', max: 6, start: startTrace },
  { id: 'robot', max: 5, start: startRobot },
  { id: 'light', max: 4, start: startLight },
  { id: 'bug', max: 5, start: startBug },
  { id: 'sort', max: 5, start: startSort },
  { id: 'quiz', bank: BANK, n: 8 },
] });
const { feedback, finish, choices } = G;

// ---------------------------------------------------------------- shared: code and stepping
// Render program lines in an <ol>; with tap(i) every line is a button.
function renderCode(ol, lines, tap) {
  ol.innerHTML = '';
  return lines.map((text, i) => {
    const li = document.createElement('li');
    const ind = text.match(/^ */)[0].length / 2;
    const html = esc(text.trim()).replace('___', '<span class="slot" data-slot>___</span>').replace(/(#.*)$/, '<span class="cm">$1</span>');
    if (tap) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'line';
      b.style.setProperty('--ind', ind); b.innerHTML = `<span class="ln">${i + 1}</span><span class="tx">${html}</span>`;
      b.setAttribute('aria-label', `Rad ${i + 1}: ${text.trim()}`);
      b.onclick = () => tap(i, b); li.append(b);
    } else {
      li.style.setProperty('--ind', ind); li.innerHTML = `<span class="ln">${i + 1}</span><span class="tx">${html}</span>`;
    }
    ol.append(li); return li;
  });
}
function varsTable(el, step) {
  const v = step ? step.vars : {};
  const keys = Object.keys(v);
  el.innerHTML = (step?.fn ? `<p class="fn">inne i ${esc(step.fn)}()</p>` : '') +
    (keys.length ? `<table><tbody>${keys.map((k) => `<tr><th>${esc(k)}</th><td>${esc(sv(v[k]))}</td></tr>`).join('')}</tbody></table>` : '<p class="empty">inga variabler än</p>');
}
function consoleBox(el, out) {
  el.innerHTML = `<p class="lbl">Utskrift</p>${out.length ? out.map((o) => `<p>${esc(o)}</p>`).join('') : '<p class="empty">–</p>'}`;
}
// A stepper over a recorded trace: highlights the line, shows the variables and the output.
function stepper({ lis, varsEl, outEl, noteEl, trace, onStep }) {
  let k = -1;
  const show = () => {
    lis.forEach((li) => li.classList.remove('cur'));
    const s = trace[k];
    if (s) lis[s.line]?.classList.add('cur');
    if (varsEl) varsTable(varsEl, s);
    if (outEl) consoleBox(outEl, s ? s.out : []);
    if (noteEl) noteEl.textContent = s ? `Steg ${k + 1} av ${trace.length}: rad ${s.line + 1} – ${s.note}` : 'Tryck Nästa steg för att köra första raden.';
    onStep?.(s, k);
  };
  show();
  return {
    next() { if (k < trace.length - 1) { k++; show(); } return k >= trace.length - 1; },
    end() { k = trace.length - 1; show(); },
    get done() { return k >= trace.length - 1; },
  };
}

// ---------------------------------------------------------------- station 1: follow the code
// Each template: (level, make) -> { code, ask (a variable, or null for the output), wrongs, why, ctx }
const TRACE = [
  [1, () => { const a = ri(3, 9), b = ri(2, 8); return { code: [`a = ${a}`, `b = ${b}`, 'a = a + b', 'b = a - b'], ask: 'b', wrongs: [b, a + b, a - b],
    why: `Raderna körs uppifrån och ned. a = a + b gör a till ${a + b}. Sedan räknas b = a − b med det nya a: ${a + b} − ${b} = ${a}.` }; }],
  [1, () => { const p = ri(12, 25), n = ri(2, 4), r = pick([5, 10]); return { ctx: 'Du köper snacks till filmkvällen.',
    code: [`pris = ${p}`, `antal = ${n}`, 'summa = pris * antal', `summa = summa - ${r}`], ask: 'summa', wrongs: [p * n, p * n + r, p + n - r],
    why: `summa = ${p} · ${n} = ${p * n}. Nästa rad använder det värdet: ${p * n} − ${r} = ${p * n - r}.` }; }],
  [1, () => { const a = ri(2, 9), d = ri(3, 7); return { code: [`x = ${a}`, 'y = x', `x = x + ${d}`], ask: 'y', wrongs: [a + d, d, a + 2 * d],
    why: `y = x kopierar värdet som x har just då, alltså ${a}. När x ändras efteråt påverkas inte y.` }; }],
  [2, () => { const age = pick([14, 16, 17, 18, 18, 19]); return { ctx: 'Biobiljett med ungdomsrabatt.',
    code: [`ålder = ${age}`, 'pris = 130', 'om ålder < 18:', '  pris = pris - 40', 'skriv pris'], ask: null, wrongs: ['90', '130', '40'],
    why: age < 18 ? `${age} < 18 är sant, så raden med rabatten körs: 130 − 40 = 90.` : `${age} < 18 är falskt${age === 18 ? ' – 18 är inte mindre än 18' : ''}. Den indragna raden hoppas över och priset är kvar på 130.` }; }],
  [2, () => { const b = pick([ri(5, 19), ri(20, 59), ri(60, 99), 20, 60]); return { ctx: 'Mobilen väljer energiläge.',
    code: [`batteri = ${b}`, 'om batteri < 20:', '  läge = "spar"', 'annars om batteri < 60:', '  läge = "normal"', 'annars:', '  läge = "full fart"'], ask: 'läge', wrongs: ['"spar"', '"normal"', '"full fart"'],
    why: b < 20 ? `${b} < 20 är sant, så läge blir "spar" och resten hoppas över.` : b < 60 ? `${b} < 20 är falskt. Då prövas nästa villkor: ${b} < 60 är sant, så läge blir "normal".` : `${b} < 20 och ${b} < 60 är båda falska, så annars körs: läge blir "full fart".` }; }],
  [2, () => { const p = pick([8, 10, 12]), t = pick([45, 60, 75]); return { ctx: 'Guld kräver minst 10 poäng och en tid under 60 sekunder.',
    code: [`poäng = ${p}`, `tid = ${t}`, 'om poäng >= 10 och tid < 60:', '  skriv "guld"', 'annars:', '  skriv "försök igen"'], ask: null, wrongs: ['guld', 'försök igen', '(ingenting)'],
    why: `poäng >= 10 är ${p >= 10 ? 'sant' : 'falskt'} och tid < 60 är ${t < 60 ? 'sant' : 'falskt'}. och kräver att båda är sanna${p >= 10 && t < 60 ? ' – det är de' : ''}.` }; }],
  [3, () => { const n = ri(4, 7); return { code: ['summa = 0', `för i från 1 till ${n}:`, '  summa = summa + i'], ask: 'summa', wrongs: [n * (n - 1) / 2, (n + 1) * (n + 2) / 2, n],
    why: `i blir 1, 2 … ${n}, och varje varv läggs i till: ${Array.from({ length: n }, (_, k) => k + 1).join(' + ')} = ${n * (n + 1) / 2}.` }; }],
  [3, () => { const n = ri(3, 6); return { code: ['x = 1', `upprepa ${n} gånger:`, '  x = x * 2'], ask: 'x', wrongs: [2 * n, 2 ** (n - 1), 2 ** (n + 1)],
    why: `x fördubblas ${n} gånger: ${Array.from({ length: n + 1 }, (_, k) => 2 ** k).join(' → ')}.` }; }],
  [3, () => { const a = ri(10, 20), k = pick([3, 4]); const seq = []; for (let x = a; x > 0; x -= k) seq.push(x); seq.push(a - k * seq.length);
    return { code: [`tal = ${a}`, 'steg = 0', 'medan tal > 0:', `  tal = tal - ${k}`, '  steg = steg + 1'], ask: 'steg', wrongs: [Math.floor(a / k), seq.length + 1, a - k],
      why: `tal går ${seq.join(' → ')}. Loopen körs ${seq.length - 1} gånger – sedan är tal > 0 falskt.` }; }],
  [3, () => { const v = pick([50, 75, 100, 150]), goal = pick([400, 500, 600]); const w = Math.ceil(goal / v); return { ctx: `Du sparar till hörlurar för ${goal} kr.`,
    code: ['sparat = 0', 'vecka = 0', `medan sparat < ${goal}:`, `  sparat = sparat + ${v}`, '  vecka = vecka + 1'], ask: 'vecka', wrongs: [w + 1, w - 1, Math.floor(goal / v) === w ? w + 2 : Math.floor(goal / v)],
    why: `Efter ${w} veckor är sparat ${w * v}${w * v === goal ? ', och ' + goal + ' < ' + goal + ' är falskt' : ', som inte är mindre än ' + goal}. Då slutar loopen.` }; }],
  [4, () => { const p = pick([40, 80, 120, 200, 360]); return { ctx: 'Moms på 25 % läggs på priset.',
    code: ['funktion med_moms(pris):', '  returnera pris + pris / 4', `a = med_moms(${p})`], ask: 'a', wrongs: [p / 4, p + 4, p],
    why: `Anropet med_moms(${p}) ger parametern pris värdet ${p}. Funktionen returnerar ${p} + ${p}/4 = ${p + p / 4}, och det värdet hamnar i a.` }; }],
  [4, () => { const [a, b, c] = shuffle([ri(1, 6), ri(7, 13), ri(14, 20)]); return { code: ['funktion störst(a, b):', '  om a > b:', '    returnera a', '  returnera b', `x = störst(${a}, ${b})`, `y = störst(x, ${c})`], ask: 'y', wrongs: [c, Math.min(a, b), a + b],
    why: `x = störst(${a}, ${b}) = ${Math.max(a, b)}. Sedan y = störst(${Math.max(a, b)}, ${c}) = ${Math.max(a, b, c)}. När returnera körs avslutas funktionen direkt.` }; }],
  [4, () => { const n = ri(6, 10), k = ri(2, 5); return { code: ['antal = 0', `för i från 1 till ${n}:`, `  om i > ${k}:`, '    antal = antal + 1'], ask: 'antal', wrongs: [n - k + 1, n - k - 1, n],
    why: `Bara i = ${k + 1} … ${n} är större än ${k}. Det är ${n - k} tal.` }; }],
  [4, () => { const n = ri(3, 4); const sq = Array.from({ length: n }, (_, k) => (k + 1) ** 2); return { code: ['funktion kvadrat(n):', '  returnera n * n', 'summa = 0', `för i från 1 till ${n}:`, '  summa = summa + kvadrat(i)'], ask: 'summa', wrongs: [n * (n + 1) / 2, n * n, sq.slice(0, -1).reduce((s, x) => s + x, 0)],
    why: `Varje varv anropas kvadrat(i): ${sq.join(' + ')} = ${sq.reduce((s, x) => s + x, 0)}.` }; }],
];

function traceAnswer(t) {
  const r = Lang.run(t.code);
  return t.ask ? sv(r.vars[t.ask]) : (r.out.join(' ') || '(ingenting)');
}
function makeChoices(right, wrongs) {
  const seen = new Set([right]); const out = [right];
  for (const w of wrongs.map(String).map((x) => (/^-?\d+(\.\d+)?$/.test(x) ? sv(Number(x)) : x))) if (!seen.has(w)) { seen.add(w); out.push(w); }
  let d = 1; const n = Number(right.replace(',', '.'));
  while (out.length < 4 && Number.isFinite(n)) { for (const c of [n + d, n - d]) if (out.length < 4 && !seen.has(sv(c))) { seen.add(sv(c)); out.push(sv(c)); } d++; }
  return out.slice(0, 4);
}

function startTrace() {
  const plan = [1, 2, 2, 3, 4, 4]; const used = new Set();
  const tasks = plan.map((lv) => { const opts = TRACE.map((x, i) => i).filter((i) => TRACE[i][0] === lv && !used.has(i)); const i = pick(opts); used.add(i); return TRACE[i][1](); });
  let i = 0; let got = 0;
  $('tr-done').innerHTML = '';
  const show = () => {
    const t = tasks[i]; const right = traceAnswer(t);
    $('tr-count').textContent = `${i + 1}/${tasks.length}`;
    $('tr-q').innerHTML = (t.ctx ? `<span class="ctx">${esc(t.ctx)}</span> ` : '') + (t.ask ? `Vad är <code>${esc(t.ask)}</code> när programmet är klart?` : 'Vad skriver programmet?');
    const lis = renderCode($('tr-code'), t.code);
    $('tr-fb').textContent = ''; $('tr-step').hidden = true; $('tr-go').hidden = true; $('tr-show').hidden = true;
    const run = Lang.run(t.code);
    let st = null;
    const openStepper = () => {
      $('tr-step').hidden = false; $('tr-show').hidden = true;
      st = stepper({ lis, varsEl: $('tr-vars'), outEl: $('tr-out'), noteEl: $('tr-note'), trace: run.trace });
      $('tr-next').onclick = () => st.next(); $('tr-all').onclick = () => st.end();
    };
    $('tr-show').onclick = openStepper;
    const ans = makeChoices(right, t.wrongs.map((w) => (typeof w === 'number' ? w : w)));
    choices($('tr-choices'), ans.map(esc), (first) => {
      if (first) got++;
      feedback($('tr-fb'), true, `✓ Rätt: ${esc(right)}. ${esc(t.why)}`);
      $('tr-go').hidden = false; $('tr-go').textContent = i < tasks.length - 1 ? 'Nästa uppgift' : 'Se resultatet';
      if (!st) $('tr-show').hidden = false;
    }, () => {
      feedback($('tr-fb'), false, `✗ Inte riktigt. Så här kör datorn programmet – ett steg i taget. ${esc(t.why)}`);
      if (!st) openStepper();
    });
  };
  $('tr-go').onclick = () => {
    i++;
    if (i < tasks.length) { show(); window.scrollTo(0, 0); return; }
    $('tr-q').textContent = ''; $('tr-code').innerHTML = ''; $('tr-choices').innerHTML = ''; $('tr-fb').textContent = '';
    $('tr-step').hidden = true; $('tr-go').hidden = true; $('tr-show').hidden = true; $('tr-count').textContent = '';
    finish('trace', got, tasks.length, $('tr-done'), got === tasks.length ? 'rätt på första försöket. Du läser kod som en dator.' : 'rätt på första försöket. Uppgifterna slumpas – kör igen!');
  };
  show();
}

// ---------------------------------------------------------------- station 2: the robot
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // up, right, down, left
const SIZE = 6;
function makeMaze(segments) {
  for (let tries = 0; tries < 500; tries++) {
    let x = ri(0, SIZE - 1), y = ri(0, SIZE - 1), d = ri(0, 3);
    const start = { x, y, d }; const cells = [[x, y]]; const key = (a, b) => a + ',' + b; const on = new Set([key(x, y)]);
    const plan = []; let ok = true;
    for (let s = 0; s < segments && ok; s++) {
      if (s > 0) { const turn = pick(['vänster', 'höger']); d = turn === 'höger' ? (d + 1) % 4 : (d + 3) % 4; plan.push(turn); }
      const len = ri(1, 3) + (s === 0 ? 1 : 0); let moved = 0;
      for (let k = 0; k < len; k++) {
        const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
        if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE || on.has(key(nx, ny))) break;
        // the new cell may touch only the cell we come from: no shortcuts
        const touch = DIRS.some(([dx, dy]) => !(nx + dx === x && ny + dy === y) && on.has(key(nx + dx, ny + dy)));
        if (touch) break;
        x = nx; y = ny; on.add(key(x, y)); cells.push([x, y]); moved++;
      }
      if (!moved) ok = false; else plan.push({ fwd: moved });
    }
    if (!ok || cells.length < segments + 2) continue;
    const best = plan.length;
    return { start, goal: { x, y }, on, best, cells };
  }
  return null;
}
function startRobot() {
  const plan = [2, 2, 3, 4, 5]; let i = 0; let got = 0; let maze; let prog = []; let rep = 0; let tries = 0; let busy = false; let timer = 0;
  G.cleanups.push(() => { clearTimeout(timer); busy = false; });
  $('rb-done').innerHTML = '';
  const grid = $('rb-grid');
  const bot = document.createElement('div'); bot.className = 'bot';
  bot.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="7" y="9" width="26" height="24" rx="7" fill="#1f4e5f"/><path d="M20 2 L28 11 H12 Z" fill="#d9622b"/><circle cx="15" cy="19" r="3.2" fill="#fff"/><circle cx="25" cy="19" r="3.2" fill="#fff"/><rect x="13" y="26" width="14" height="3" rx="1.5" fill="#fff"/></svg>';
  const place = (p) => { bot.style.setProperty('--x', p.x); bot.style.setProperty('--y', p.y); bot.style.setProperty('--d', p.dAngle ?? p.d * 90); };
  const drawGrid = () => {
    grid.innerHTML = '';
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
      const c = document.createElement('div'); const k = x + ',' + y;
      c.className = 'cell ' + (maze.on.has(k) ? 'floor' : 'wall'); c.dataset.k = k;
      if (x === maze.goal.x && y === maze.goal.y) { c.classList.add('goal'); c.textContent = '⚑'; }
      grid.append(c);
    }
    grid.append(bot); bot.classList.remove('crash');
    place({ ...maze.start, dAngle: maze.start.d * 90 });
  };
  const lineText = (c) => (c.times > 1 ? `upprepa ${c.times} gånger: ` : '') + ({ fram: 'gå fram', vänster: 'sväng vänster', höger: 'sväng höger' }[c.cmd]);
  const drawProg = () => {
    const ol = $('rb-prog'); ol.innerHTML = '';
    if (!prog.length && !rep) ol.innerHTML = '<li class="empty">Tryck på blocken för att bygga programmet. Tryck på en rad för att ta bort den.</li>';
    prog.forEach((c, k) => {
      const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button';
      b.innerHTML = `<span class="ln">${k + 1}</span>${esc(lineText(c))} <span class="x" aria-hidden="true">×</span>`; b.setAttribute('aria-label', `Ta bort rad ${k + 1}: ${lineText(c)}`);
      b.onclick = () => { if (busy) return; prog.splice(k, 1); drawProg(); };
      li.append(b); ol.append(li);
    });
    if (rep) { const li = document.createElement('li'); li.className = 'pending'; li.textContent = `upprepa ${rep} gånger: … välj blocket`; ol.append(li); }
    $('rb-rep').innerHTML = `<b aria-hidden="true">⟳</b><small>${rep ? `${rep} gånger` : 'upprepa'}</small>`;
    $('rb-rep').setAttribute('aria-label', rep ? `Upprepa ${rep} gånger: välj blocket som ska upprepas` : 'Upprepa nästa block');
    $('rb-rep').setAttribute('aria-pressed', String(rep > 0));
    $('rb-rep').classList.toggle('on', rep > 0);
  };
  const add = (cmd) => { if (busy || prog.length >= 12) return; prog.push({ cmd, times: rep || 1 }); rep = 0; resetBot(); drawProg(); };
  const resetBot = () => { if (!maze) return; grid.querySelectorAll('.trail').forEach((c) => c.classList.remove('trail')); grid.querySelectorAll('.bad').forEach((li) => li.classList.remove('bad')); bot.classList.remove('crash'); place({ ...maze.start, dAngle: maze.start.d * 90 }); };
  $('rb-fwd').onclick = () => add('fram'); $('rb-left').onclick = () => add('vänster'); $('rb-right').onclick = () => add('höger');
  $('rb-rep').onclick = () => { if (busy) return; rep = rep === 0 ? 2 : rep === 4 ? 0 : rep + 1; drawProg(); };
  $('rb-undo').onclick = () => { if (busy) return; if (rep) rep = 0; else prog.pop(); resetBot(); drawProg(); };
  $('rb-clear').onclick = () => { if (busy) return; prog = []; rep = 0; resetBot(); drawProg(); };
  const show = () => {
    maze = makeMaze(plan[i]); prog = []; rep = 0; tries = 0;
    $('rb-count').textContent = `${i + 1}/${plan.length}`; $('rb-fb').textContent = ''; $('rb-go').hidden = true;
    $('rb-task').textContent = `Få roboten till flaggan ⚑. Vänster och höger räknas från robotens håll. Kortast: ${maze.best} rader.`;
    drawGrid(); drawProg(); setBusy(false);
  };
  const setBusy = (b) => { busy = b; ['rb-fwd', 'rb-left', 'rb-right', 'rb-rep', 'rb-undo', 'rb-clear', 'rb-run'].forEach((id) => { $(id).disabled = b; }); };
  $('rb-run').onclick = () => {
    if (busy || !prog.length) { if (!prog.length) feedback($('rb-fb'), false, 'Programmet är tomt. Tryck på blocken först.'); return; }
    resetBot(); tries++; setBusy(true); $('rb-fb').textContent = ''; $('rb-fb').className = 'feedback';
    const steps = []; prog.forEach((c, k) => { for (let n = 0; n < c.times; n++) steps.push({ cmd: c.cmd, k }); });
    let p = { ...maze.start, dAngle: maze.start.d * 90 }; let s = 0;
    const lis = [...$('rb-prog').children];
    const tick = () => {
      lis.forEach((li) => li.classList.remove('cur'));
      if (s >= steps.length) return end(false, `Programmet tog slut innan roboten var framme. Den står ${p.x === maze.goal.x || p.y === maze.goal.y ? 'nära' : 'en bit från'} flaggan – lägg till fler rader.`);
      const st = steps[s++]; lis[st.k]?.classList.add('cur');
      if (st.cmd === 'vänster') { p.d = (p.d + 3) % 4; p.dAngle -= 90; }
      else if (st.cmd === 'höger') { p.d = (p.d + 1) % 4; p.dAngle += 90; }
      else {
        const nx = p.x + DIRS[p.d][0], ny = p.y + DIRS[p.d][1];
        if (!maze.on.has(nx + ',' + ny)) { bot.classList.add('crash'); lis[st.k]?.classList.add('bad'); return end(false, `✗ Krock på rad ${st.k + 1}: framför roboten är det vägg. Kolla åt vilket håll den tittar innan raden.`); }
        p.x = nx; p.y = ny; grid.querySelector(`[data-k="${nx},${ny}"]`)?.classList.add('trail');
      }
      place(p);
      if (p.x === maze.goal.x && p.y === maze.goal.y) return end(true);
      timer = setTimeout(tick, 420);
    };
    const end = (ok, msg) => {
      setBusy(false);
      if (ok) {
        if (tries === 1) got++;
        const n = prog.length;
        feedback($('rb-fb'), true, `✓ Framme${tries === 1 ? ' på första körningen' : ''}! Du använde ${n} ${n === 1 ? 'rad' : 'rader'}${n <= maze.best ? ' – kortast möjliga.' : `. Det går med ${maze.best}: använd upprepa när roboten ska gå fram flera steg i rad.`}`);
        ['rb-fwd', 'rb-left', 'rb-right', 'rb-rep', 'rb-undo', 'rb-clear', 'rb-run'].forEach((id) => { $(id).disabled = true; });
        $('rb-go').hidden = false; $('rb-go').textContent = i < plan.length - 1 ? 'Nästa bana' : 'Se resultatet';
        $('rb-go').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      } else { feedback($('rb-fb'), false, msg); sk('hint'); $('rb-fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    };
    timer = setTimeout(tick, 250);
  };
  $('rb-go').onclick = () => {
    i++;
    if (i < plan.length) { show(); return; }
    $('rb-go').hidden = true; $('rb-fb').textContent = ''; $('rb-count').textContent = '';
    finish('robot', got, plan.length, $('rb-done'), 'banor klara på första körningen.');
    $('rb-done').scrollIntoView({ block: 'center' });
  };
  show();
}

// ---------------------------------------------------------------- station 3: the traffic light
// Each item: { goal, code (with ___ in one line), opts [right, wrong, wrong], why }. The right option
// gives the expected timeline; the child's choice is run and compared with it.
const LIGHT = [
  () => { const a = ri(2, 4), g = ri(3, 5); return { goal: 'Bilarnas ljus i Sverige går rött → rött och gult → grönt → gult → rött. Fyll i luckan.',
    code: ['bil = "röd"', `vänta ${a}`, 'bil = ___', 'vänta 1', 'bil = "grön"', `vänta ${g}`, 'bil = "gul"', 'vänta 1', 'bil = "röd"', 'vänta 1'], opts: ['"röd+gul"', '"gul"', '"grön"'],
    why: 'Efter rött kommer rött och gult tillsammans – en varning om att det snart blir grönt.' }; },
  () => { const g = ri(3, 6); return { goal: 'Bilarna har grönt. Vad ska lysa innan det blir rött?',
    code: ['bil = "grön"', `vänta ${g}`, 'bil = ___', 'vänta 2', 'bil = "röd"', 'vänta 2'], opts: ['"gul"', '"röd+gul"', '"grön"'],
    why: 'Från grönt går ljuset till gult en kort stund, så att bilarna hinner stanna. Rött och gult används bara på väg mot grönt.' }; },
  () => { const w = ri(4, 7); return { goal: 'Bilarna har fått rött. Nu ska de gående få gå i några sekunder.',
    code: ['gående = "röd"', 'bil = "gul"', 'vänta 2', 'bil = "röd"', 'vänta 1', '___', `vänta ${w}`, 'gående = "röd"', 'vänta 1'], opts: ['gående = "grön"', 'bil = "grön"', 'gående = "röd"'],
    why: 'Det är variabeln gående som styr gubben. Får bilarna grönt samtidigt som gående går blir det farligt.' }; },
  () => { const g = ri(3, 5), w = ri(4, 6); return { goal: 'Gående får aldrig ha grönt medan bilarna har något annat än rött.',
    code: ['bil = "grön"', 'gående = "röd"', `vänta ${g}`, 'bil = "gul"', 'vänta 2', '___', 'gående = "grön"', `vänta ${w}`], opts: ['bil = "röd"', 'bil = "grön"', 'gående = "röd"'],
    why: 'Bilarnas ljus måste bli rött innan gubben blir grön – ordningen på raderna är säkerheten.' }; },
  () => { const w = ri(4, 6); return { goal: 'Knappen är en sensor. Någon har tryckt – då ska gående få grönt.',
    code: ['knapp = sant  # någon har tryckt', 'bil = "grön"', 'gående = "röd"', 'vänta 2', 'om ___:', '  bil = "gul"', '  vänta 2', '  bil = "röd"', '  gående = "grön"', `  vänta ${w}`], opts: ['knapp == sant', 'knapp == falskt', 'bil == "röd"'],
    why: 'Villkoret ska fråga sensorn: har knappen tryckts? knapp == sant är då sant och de indragna raderna körs.' }; },
  () => { return { goal: 'Ingen har tryckt på knappen. Då ska bilarna fortsätta ha grönt.',
    code: ['knapp = falskt  # ingen har tryckt', 'bil = "grön"', 'gående = "röd"', 'vänta 2', 'om ___:', '  bil = "gul"', '  vänta 2', '  bil = "röd"', '  gående = "grön"', '  vänta 5', 'annars:', '  vänta 4'], opts: ['knapp == sant', 'knapp == falskt', 'inte knapp'],
    why: 'knapp är falskt. knapp == sant blir då falskt, så annars körs och bilarna behåller grönt. knapp == falskt och inte knapp är båda sanna – fel gren.' }; },
  () => { const n = pick([2, 3]); return { goal: `Ljuset ska gå ${n === 2 ? 'två' : 'tre'} hela varv och sedan stanna.`,
    code: ['upprepa ___ gånger:', '  bil = "röd"', '  vänta 2', '  bil = "röd+gul"', '  vänta 1', '  bil = "grön"', '  vänta 3', '  bil = "gul"', '  vänta 1'], opts: [String(n), String(n + 1), String(n - 1)],
    why: `Talet efter upprepa är antalet varv. ${n} gånger ger ${n} hela varv.` }; },
  () => { const w = ri(6, 8); return { goal: `Det är en bred gata: de gående behöver ${w} sekunder för att hinna över.`,
    code: ['bil = "röd"', 'gående = "grön"', 'vänta ___', 'gående = "röd"', 'vänta 1', 'bil = "röd+gul"', 'vänta 1', 'bil = "grön"', 'vänta 2'], opts: [String(w), String(w - 3), '1'],
    why: `vänta håller kvar ljuset. Med vänta ${w} lyser gubben grön i ${w} sekunder.` }; },
  () => { const cars = pick([6, 8, 10]); return { goal: `${cars} bilar köar och två bilar hinner över per sekund. Grönt ska lysa så länge någon bil väntar.`,
    code: [`bilar = ${cars}  # sensor i vägen räknar bilarna`, 'bil = "grön"', 'medan ___:', '  bilar = bilar - 2', '  vänta 1', 'bil = "gul"', 'vänta 1', 'bil = "röd"', 'vänta 1'], opts: ['bilar > 0', 'bilar == 0', 'bilar > 4'],
    why: `Loopen ska fortsätta medan det finns bilar kvar: bilar > 0. ${cars} bilar, två per sekund, ger ${cars / 2} sekunder grönt.` }; },
  () => { const h = pick([22, 23]); return { goal: `I den här korsningen blinkar ljuset gult på natten, från kl 22 till kl 06. Klockan är ${h}.`,
    code: [`klockan = ${h}`, 'om ___:', '  bil = "gul"  # blinkar', '  vänta 3', 'annars:', '  bil = "grön"', '  vänta 3'], opts: ['klockan >= 22 eller klockan < 6', 'klockan >= 22 och klockan < 6', 'klockan < 22'],
    why: 'Natten är både sena kvällen (22 och senare) eller tidiga morgonen (före 6). Ett klockslag kan inte vara båda – därför eller, inte och.' }; },
  () => { const w = ri(4, 6); return { goal: 'Säkerhetstid: när bilarna har fått rött ska alla ha rött i 1 sekund innan gubben blir grön.',
    code: ['bil = "gul"', 'gående = "röd"', 'vänta 2', 'bil = "röd"', '___', 'gående = "grön"', `vänta ${w}`], opts: ['vänta 1', 'vänta 0', 'gående = "grön"'],
    why: 'vänta 1 gör att båda ljusen är röda en sekund. En bil som precis körde mot gult hinner ut ur korsningen.' }; },
  () => { const k = ri(3, 6); return { goal: `Variabeln tid är en klocka som räknar sekunder. Bilarna ska ha grönt de första ${k} sekunderna.`,
    code: ['bil = "grön"', 'gående = "röd"', 'medan ___:', '  vänta 1', 'bil = "gul"', 'vänta 2', 'bil = "röd"', 'vänta 1', 'gående = "grön"', 'vänta 4'], opts: [`tid < ${k}`, `tid > ${k}`, 'tid == 0'],
    why: `Loopen väntar en sekund i taget så länge tid < ${k}. När tid blir ${k} är villkoret falskt och ljuset går vidare.` }; },
];
const fill = (code, opt) => code.map((l) => l.replace('___', opt));
function lightRun(code) {
  const r = Lang.run(code, {}, { clock: true, max: 300 });
  const segs = []; let last = { bil: 'av', gående: 'av' };
  for (const s of r.trace) {
    const cur = { bil: s.vars.bil ?? 'av', gående: s.vars['gående'] ?? 'av' };
    const prevT = segs.length ? segs[segs.length - 1].to : 0;
    if (s.t > prevT) segs.push({ bil: last.bil, gående: last.gående, from: prevT, to: s.t });
    last = cur;
  }
  const merged = []; for (const s of segs) { const m = merged[merged.length - 1]; if (m && m.bil === s.bil && m.gående === s.gående) m.to = s.to; else merged.push({ ...s }); }
  return { ...r, segs: merged };
}
const segKey = (segs) => JSON.stringify(segs.map((s) => [s.bil, s.gående, s.to - s.from]));
function lightIssues(segs) {
  const out = [];
  if (segs.some((s) => s.gående === 'grön' && s.bil !== 'röd')) out.push('⚠ Fara: gående hade grönt medan bilarna inte hade rött.');
  const NEXT = { röd: 'röd+gul', 'röd+gul': 'grön', grön: 'gul', gul: 'röd' };
  let prev = null;
  for (const s of segs) { if (prev && s.bil !== prev && s.bil !== 'av' && prev !== 'av' && NEXT[prev] !== s.bil) { out.push(`⚠ Bilarnas ljus gick från ${prev} direkt till ${s.bil}.`); break; } prev = s.bil; }
  return out;
}
function drawLights(car, walk) {
  const parts = car.split('+');
  document.querySelectorAll('.lamp-post:not(.walk) i').forEach((l) => l.classList.toggle('on', parts.includes(l.dataset.l)));
  document.querySelectorAll('.lamp-post.walk i').forEach((l) => l.classList.toggle('on', walk === l.dataset.l));
  $('tl-car').textContent = car; $('tl-walk').textContent = walk;
}
function drawTimeline(el, segs, label) {
  const total = Math.max(1, segs.length ? segs[segs.length - 1].to : 1);
  const row = (key) => `<div class="tl-row"><span class="tl-lbl">${key === 'bil' ? 'Bilar' : 'Gående'}</span><div class="tl-bar">${segs.map((s) =>
    `<span class="seg s-${s[key].replace('+', '-')}" style="flex:${s.to - s.from}" title="${s[key]}">${{ röd: 'röd', gul: 'gul', grön: 'grön', 'röd+gul': 'r+g', av: '' }[s[key]] ?? ''}</span>`).join('')}</div></div>`;
  el.innerHTML = `<p class="lbl">${label} · ${sv(total)} s</p>${row('bil')}${row('gående')}`;
}
function startLight() {
  const items = shuffle(LIGHT).slice(0, 4).map((f) => f());
  let i = 0; let got = 0; let timer = 0; let chosen = null; let tries = 0; let running = false; let skip = null;
  G.cleanups.push(() => { clearTimeout(timer); running = false; });
  $('tl-done').innerHTML = '';
  const show = () => {
    const it = items[i]; chosen = null; tries = 0;
    it.expected = lightRun(fill(it.code, it.opts[0]));
    $('tl-count').textContent = `${i + 1}/${items.length}`;
    $('tl-goal').textContent = it.goal; $('tl-fb').textContent = ''; $('tl-fb').className = 'feedback'; $('tl-time').innerHTML = '';
    $('tl-go').hidden = true; $('tl-run').hidden = false; $('tl-run').disabled = true; $('tl-skip').hidden = true;
    $('tl-hint').textContent = 'Välj vad som ska stå i luckan och tryck Kör.';
    renderCode($('tl-code'), it.code); drawLights('av', 'av'); $('tl-clock').textContent = '0 s';
    const box = $('tl-choices'); box.innerHTML = '';
    for (const o of shuffle(it.opts)) {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'mono'; b.textContent = o;
      b.onclick = () => {
        if (running) return; chosen = o;
        box.querySelectorAll('button').forEach((x) => x.classList.toggle('picked', x === b));
        box.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        renderCode($('tl-code'), fill(it.code, o)); $('tl-run').disabled = false;
        const li = [...$('tl-code').children][it.code.findIndex((l) => l.includes('___'))]; li?.classList.add('filled');
      };
      box.append(b);
    }
  };
  $('tl-run').onclick = () => {
    if (!chosen || running) return;
    const it = items[i]; const code = fill(it.code, chosen); const r = lightRun(code); tries++;
    const lis = [...$('tl-code').children]; running = true; $('tl-run').disabled = true; $('tl-skip').hidden = false;
    $('tl-choices').querySelectorAll('button').forEach((b) => { b.disabled = true; });
    $('tl-fb').textContent = ''; $('tl-fb').className = 'feedback';
    let k = 0;
    const paint = (s) => { lis.forEach((li) => li.classList.remove('cur')); if (s) { lis[s.line]?.classList.add('cur'); drawLights(s.vars.bil ?? 'av', s.vars['gående'] ?? 'av'); $('tl-clock').textContent = `${sv(s.t)} s`; } };
    const done = () => {
      clearTimeout(timer); running = false; $('tl-skip').hidden = true;
      paint(r.trace[r.trace.length - 1]);
      drawTimeline($('tl-time'), r.segs, 'Din körning');
      const ok = segKey(r.segs) === segKey(it.expected.segs) && !r.error;
      const issues = lightIssues(r.segs);
      if (ok) {
        if (tries === 1) got++;
        feedback($('tl-fb'), true, `✓ Rätt! ${esc(it.why)}`);
        $('tl-run').hidden = true; $('tl-go').hidden = false; $('tl-go').textContent = i < items.length - 1 ? 'Nästa uppgift' : 'Se resultatet';
      } else {
        const exp = it.expected.segs[it.expected.segs.length - 1]?.to ?? 0;
        feedback($('tl-fb'), false, `✗ Inte riktigt. ${r.error ? esc(r.error) + ' ' : ''}${issues.map(esc).join(' ')} Jämför tidslinjen med målet: rätt program tar ${sv(exp)} s. Välj ett annat alternativ och kör igen.`);
        sk('hint');
        const want = document.createElement('div'); drawTimeline(want, it.expected.segs, 'Så ska det bli'); $('tl-time').append(...want.childNodes);
        $('tl-choices').querySelectorAll('button').forEach((b) => { b.disabled = false; });
      }
      $('tl-fb').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    skip = done;
    const tick = () => {
      if (!running) return;
      if (k >= r.trace.length) return done();
      const s = r.trace[k++]; paint(s);
      const prev = r.trace[k - 2]; const waited = prev ? s.t - prev.t : s.t;
      timer = setTimeout(tick, 260 + Math.min(waited, 4) * 220);
    };
    tick();
  };
  $('tl-skip').onclick = () => skip?.();
  $('tl-go').onclick = () => {
    i++;
    if (i < items.length) { show(); window.scrollTo(0, 0); return; }
    $('tl-go').hidden = true; $('tl-fb').textContent = ''; $('tl-count').textContent = ''; $('tl-choices').innerHTML = ''; $('tl-hint').textContent = '';
    finish('light', got, items.length, $('tl-done'), 'rätt på första körningen. Så programmeras styrning med sensorer.');
    $('tl-done').scrollIntoView({ block: 'center' });
  };
  show();
}

// ---------------------------------------------------------------- station 4: find the bug
// { goal, code, bug (line index), fix: [right line, wrong, wrong], why }
const BUGS = [
  { goal: 'Programmet ska räkna ut 1 + 2 + 3 + 4 + 5.', code: ['summa = 0', 'för i från 1 till 4:', '  summa = summa + i', 'skriv summa'], bug: 1,
    fix: ['för i från 1 till 5:', 'för i från 0 till 4:', 'för i från 2 till 5:'], why: 'Loopen slutade ett varv för tidigt. Ett-för-lite-fel är bland de vanligaste buggarna.' },
  { goal: 'Programmet ska räkna ut medelvärdet av tre provresultat.', code: ['a = 12', 'b = 15', 'c = 18', 'medel = a + b + c / 3', 'skriv medel'], bug: 3,
    fix: ['medel = (a + b + c) / 3', 'medel = (a + b + c) * 3', 'medel = a + b + c'], why: 'Division räknas före addition. Utan parentes delas bara c med 3.' },
  { goal: 'Filmen är från 15 år. Den som är 15 ska få se den.', code: ['ålder = 15', 'gräns = 15', 'om ålder > gräns:', '  skriv "Du får se filmen"', 'annars:', '  skriv "Du är för ung"'], bug: 2,
    fix: ['om ålder >= gräns:', 'om ålder < gräns:', 'om gräns > ålder:'], why: '15 > 15 är falskt. ">=" betyder större än eller lika med – då kommer gränsfallet med.' },
  { goal: 'Programmet ska räkna ned 3, 2, 1 och sedan skriva Kör!', code: ['tal = 3', 'medan tal > 0:', '  skriv tal', '  tal = tal + 1', 'skriv "Kör!"'], bug: 3,
    fix: ['  tal = tal - 1', '  tal = 0', '  tal = tal * 2'], why: 'tal växte hela tiden, så tal > 0 var alltid sant – en oändlig loop. Loopen måste röra sig mot slutet.' },
  { goal: 'Ett par skor kostar 200 kr och har 20 % rabatt. Programmet ska skriva det nya priset.', code: ['pris = 200', 'rabatt = pris * 0.2', 'nytt = pris + rabatt', 'skriv nytt'], bug: 2,
    fix: ['nytt = pris - rabatt', 'nytt = rabatt - pris', 'nytt = pris * rabatt'], why: 'Rabatten ska dras av, inte läggas till: 200 − 40 = 160.' },
  { goal: 'Funktionen dubbla ska returnera det dubbla talet.', code: ['funktion dubbla(n):', '  svar = n * 2', '  returnera n', 'x = dubbla(7)', 'skriv x'], bug: 2,
    fix: ['  returnera svar', '  returnera 2', '  returnera n + 2'], why: 'Funktionen räknade rätt men returnerade fel variabel. Det som står efter returnera är svaret.' },
  { goal: 'Programmet ska skriva 7:ans tabell: 7, 14, 21.', code: ['för i från 1 till 3:', '  skriv i + 7'], bug: 1,
    fix: ['  skriv i * 7', '  skriv 7', '  skriv i * i'], why: 'Tabellen är multiplikation: 1·7, 2·7, 3·7. i + 7 ger 8, 9, 10.' },
  { goal: 'Programmet ska skriva om talet är jämnt eller udda. % ger resten vid division.', code: ['tal = 8', 'om tal % 2 == 1:', '  skriv "jämnt"', 'annars:', '  skriv "udda"'], bug: 1,
    fix: ['om tal % 2 == 0:', 'om tal / 2 == 1:', 'om tal % 2 == 2:'], why: 'Ett jämnt tal har resten 0 när det delas med 2. 8 % 2 är 0.' },
  { goal: 'Termostaten ska slå på värmen när det är under 20 grader.', code: ['temp = 17', 'om temp < 20:', '  värme = "av"', 'annars:', '  värme = "av"', 'skriv värme'], bug: 2,
    fix: ['  värme = "på"', '  temp = 20', '  värme = "kallt"'], why: 'Båda grenarna satte värmen till av, så villkoret spelade ingen roll. När det är kallt ska värmen vara på.' },
  { goal: 'Ett trappsteg är 20 cm. Hur många steg behövs för att komma 100 cm upp?', code: ['steg = 0', 'höjd = 0', 'medan höjd <= 100:', '  höjd = höjd + 20', '  steg = steg + 1', 'skriv steg'], bug: 2,
    fix: ['medan höjd < 100:', 'medan höjd > 100:', 'medan höjd < 120:'], why: 'Med <= körs loopen en gång till när höjden redan är 100. Fem steg à 20 cm är 100 cm.' },
  { goal: 'Programmet ska hälsa: Hej Sam', code: ['namn = "Sam"', 'hälsning = "Hej " + "namn"', 'skriv hälsning'], bug: 1,
    fix: ['hälsning = "Hej " + namn', 'hälsning = "Hej namn"', 'hälsning = namn + "Hej "'], why: 'Med citattecken blir "namn" bara texten namn. Utan citattecken används variabelns värde.' },
  { goal: 'Spelaren har 3 liv och tar 1 i skada. Hur många liv är kvar?', code: ['liv = 3', 'skada = 1', 'liv = skada - 1', 'skriv liv'], bug: 2,
    fix: ['liv = liv - skada', 'liv = skada - liv', 'liv = liv + skada'], why: 'Det nya värdet ska räknas från det gamla: liv = liv − skada.' },
  { goal: 'Funktionen ska ge arean av en rektangel. 4 · 6 = 24.', code: ['funktion area(bredd, höjd):', '  returnera bredd * höjd / 2', 'skriv area(4, 6)'], bug: 1,
    fix: ['  returnera bredd * höjd', '  returnera bredd + höjd', '  returnera 2 * bredd + 2 * höjd'], why: 'Rektangelns area är bredd · höjd. Delat med 2 är triangelns area, och 2·bredd + 2·höjd är omkretsen.' },
  { goal: 'Du cyklar 30 km på 2 timmar. Programmet ska skriva farten i km/h.', code: ['sträcka = 30', 'tid = 2', 'fart = tid / sträcka', 'skriv fart'], bug: 2,
    fix: ['fart = sträcka / tid', 'fart = sträcka * tid', 'fart = sträcka - tid'], why: 'km/h betyder kilometer per timme: sträckan delat med tiden. 30 / 2 = 15.' },
  { goal: 'Programmet ska skriva 1, 2, 3, 4, 5.', code: ['i = 1', 'medan i < 5:', '  skriv i', '  i = i + 1'], bug: 1,
    fix: ['medan i <= 5:', 'medan i > 5:', 'medan i < 4:'], why: 'När i är 5 är i < 5 falskt, så 5 skrivs aldrig. Med <= kommer sista talet med.' },
  { goal: 'Tre biljetter kostar 25 kr styck. Programmet ska skriva totalen.', code: ['total = 0', 'upprepa 3 gånger:', '  total = 25', 'skriv total'], bug: 2,
    fix: ['  total = total + 25', '  total = total * 25', '  total = 25 + 25'], why: 'total = 25 skriver över värdet varje varv. total = total + 25 lägger till.' },
  { goal: 'Varna för halt väglag bara när det regnar OCH är minusgrader.', code: ['regn = sant', 'minus = falskt', 'om regn eller minus:', '  skriv "Varning: halt"', 'annars:', '  skriv "Ingen halka"'], bug: 2,
    fix: ['om regn och minus:', 'om regn:', 'om inte minus:'], why: 'eller är sant om minst en del är sann. Varningen ska kräva båda – då behövs och.' },
];
const outText = (r) => (r.error ? `fastnar: ${r.error}` : r.out.join(' · ') || '(ingenting)');
let lastPicked = null;
$('bg-choices').addEventListener('click', (e) => { lastPicked = e.target.closest('button'); }, true);
function startBug() {
  const items = shuffle(BUGS).slice(0, 5); let i = 0; let got = 0;
  $('bg-done').innerHTML = '';
  const show = () => {
    const it = items[i]; let missed = false; let phase = 1;
    const fixed = it.code.map((l, k) => (k === it.bug ? it.fix[0] : l));
    const want = outText(Lang.run(fixed)); const now = outText(Lang.run(it.code, {}, { max: 60 }));
    $('bg-count').textContent = `${i + 1}/${items.length}`;
    $('bg-goal').textContent = it.goal;
    $('bg-test').innerHTML = `<span>Ska skriva: <b>${esc(want)}</b></span><span>Skriver: <b class="badout">${esc(now)}</b></span>`;
    $('bg-hint').textContent = '1. Tryck på raden där felet sitter.';
    $('bg-fb').textContent = ''; $('bg-fb').className = 'feedback'; $('bg-choices').innerHTML = ''; $('bg-go').hidden = true;
    renderCode($('bg-code'), it.code, (k, b) => {
      if (phase !== 1 || b.classList.contains('nope')) return;
      if (k === it.bug) {
        phase = 2; b.classList.add('found'); b.querySelector('.ln').textContent = '!';
        feedback($('bg-fb'), true, '✓ Där sitter felet. Hur ska raden se ut?');
        $('bg-hint').textContent = '2. Välj den rättade raden.';
        choices($('bg-choices'), it.fix.map((f) => `<span class="mono">${esc(f.trim())}</span>`), (first) => {
          if (first && !missed) got++;
          const ln = $('bg-code').children[it.bug].querySelector('.tx'); ln.textContent = it.fix[0].trim();
          $('bg-test').innerHTML = `<span>Ska skriva: <b>${esc(want)}</b></span><span>Skriver nu: <b>${esc(want)} ✓</b></span>`;
          feedback($('bg-fb'), true, `✓ Rättat! ${esc(it.why)}`);
          $('bg-go').hidden = false; $('bg-go').textContent = i < items.length - 1 ? 'Nästa program' : 'Se resultatet';
        }, () => {
          missed = true;
          const pickedWrong = lastPicked?.textContent || '';
          const alt = it.fix.find((f) => f.trim() === pickedWrong.trim());
          const r = alt ? outText(Lang.run(it.code.map((l, kk) => (kk === it.bug ? alt : l)), {}, { max: 60 })) : '';
          feedback($('bg-fb'), false, `✗ Då skriver programmet ${esc(r)} – men det ska bli ${esc(want)}. Prova en annan rad.`);
        });
      } else {
        missed = true; b.classList.add('nope'); b.querySelector('.ln').textContent = '✗'; sk('hint');
        const ind = it.code[k].trim();
        feedback($('bg-fb'), false, `✗ Raden <span class="mono">${esc(ind)}</span> gör det den ska. Följ programmet rad för rad: var blir det första värdet fel?`);
      }
    });
  };
  $('bg-go').onclick = () => {
    i++;
    if (i < items.length) { show(); window.scrollTo(0, 0); return; }
    ['bg-goal', 'bg-hint', 'bg-count'].forEach((id) => { $(id).textContent = ''; });
    $('bg-test').innerHTML = ''; $('bg-code').innerHTML = ''; $('bg-choices').innerHTML = ''; $('bg-fb').textContent = ''; $('bg-go').hidden = true;
    finish('bug', got, items.length, $('bg-done'), 'buggar hittade och rättade utan felsteg.');
  };
  show();
}

// ---------------------------------------------------------------- station 5: sorting
function bubbleOps(a0) { const a = [...a0]; const ops = []; let c = 0;
  for (let p = 0; p < a.length - 1; p++) for (let j = 0; j < a.length - 1 - p; j++) { c++; if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; ops.push({ c, i: j, v: a[j] }, { c, i: j + 1, v: a[j + 1] }); } else ops.push({ c }); }
  return { ops, c };
}
function mergeOps(a0) { const a = [...a0]; const ops = []; let c = 0;
  const sort = (lo, hi) => { if (hi - lo < 2) return; const mid = (lo + hi) >> 1; sort(lo, mid); sort(mid, hi);
    const L = a.slice(lo, mid), R = a.slice(mid, hi); let i = 0, j = 0, k = lo;
    while (i < L.length && j < R.length) { c++; a[k] = L[i] <= R[j] ? L[i++] : R[j++]; ops.push({ c, i: k, v: a[k] }); k++; }
    while (i < L.length) { a[k] = L[i++]; ops.push({ c, i: k, v: a[k] }); k++; }
    while (j < R.length) { a[k] = R[j++]; ops.push({ c, i: k, v: a[k] }); k++; } };
  sort(0, a.length); return { ops, c };
}
function startSort() {
  const n = 6; const a = shuffle(Array.from({ length: 19 }, (_, k) => k + 2)).slice(0, n);
  let pass = 0; let j = 0; let got = 0; let missed = false; let comps = 0; let swaps = 0; let quiet = 0; let swapsThisPass = 0; let race = 0;
  G.cleanups.push(() => cancelAnimationFrame(race));
  $('so-done').innerHTML = ''; $('so-race').hidden = true; $('so-btns').hidden = false; $('so-fb').textContent = ''; $('so-fb').className = 'feedback';
  $('so-task').textContent = 'Du är bubbelsorteringen. Jämför de två markerade staplarna: står den större först ska de byta plats.';
  const draw = () => {
    const max = 20; const over = pass >= n - 1; const done = over ? 0 : n - pass; const hot = (k) => !over && (k === j || k === j + 1);
    $('so-bars').innerHTML = a.map((v, k) => `<div class="barcol${hot(k) ? ' hot' : ''}${k >= done ? ' sorted' : ''}"><span class="sbar" style="height:${(v / max) * 100}%"></span><b>${v}</b>${k >= done ? '<small>✓</small>' : hot(k) ? '<small>▲</small>' : '<small></small>'}</div>`).join('');
    $('so-count').textContent = pass < n - 1 ? `varv ${pass + 1}/${n - 1}` : '';
    $('so-tally').textContent = `Jämförelser: ${comps} · Byten: ${swaps}`;
  };
  const decide = (swap) => {
    if (pass >= n - 1) return;
    const should = a[j] > a[j + 1]; comps++;
    const x = a[j], y = a[j + 1];
    if (swap === should) feedback($('so-fb'), true, should ? `✓ ${x} > ${y}, så de byter plats.` : `✓ ${x} < ${y} – de står redan rätt.`);
    else { missed = true; sk('hint'); feedback($('so-fb'), false, should ? `✗ ${x} är större än ${y}. Den större ska bakåt, så de ska byta plats – jag gör det åt dig.` : `✗ ${x} är mindre än ${y}, så de står redan rätt. Ett onödigt byte kan förstöra ordningen – jag låter dem stå.`); }
    if (should) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swaps++; swapsThisPass++; }
    j++;
    if (j >= n - 1 - pass) {
      const top = a[n - 1 - pass];
      if (!missed) got++;
      if (!swapsThisPass) quiet++;
      const msg = `Varv ${pass + 1} klart${missed ? '' : ' utan misstag'}: ${top} har bubblat till sin plats.${swapsThisPass ? '' : ' Inga byten det här varvet – listan var redan sorterad.'}`;
      $('so-fb').innerHTML += ` <br>${esc(msg)}`;
      pass++; j = 0; missed = false; swapsThisPass = 0;
      if (pass >= n - 1) { draw(); end(); return; }
    }
    draw();
  };
  const end = () => {
    $('so-btns').hidden = true; $('so-count').textContent = '';
    const ins = (() => { const b = [...a0]; let c = 0; for (let i = 1; i < b.length; i++) { let k = i; while (k > 0) { c++; if (b[k - 1] > b[k]) { [b[k - 1], b[k]] = [b[k], b[k - 1]]; k--; } else break; } } return c; })();
    finish('sort', got, n - 1, $('so-done'), `varv utan misstag. Du gjorde ${comps} jämförelser och ${swaps} byten. ${quiet ? `${quiet} ${quiet === 1 ? 'varv' : 'varv'} bytte ingenting – en smartare bubbelsortering slutar så fort ett varv är utan byten. ` : ''}Insättningssortering hade klarat samma lista med ${ins} jämförelser.`);
    $('so-race').hidden = false; runRace(30);
    $('so-done').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  const a0 = [...a];
  const runRace = (m) => {
    cancelAnimationFrame(race);
    document.querySelectorAll('#so-n button').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.n) === m)));
    const data = shuffle(Array.from({ length: m }, (_, k) => k + 1));
    const algs = [{ ...bubbleOps(data), arr: [...data], cv: $('so-cv1'), out: $('so-c1'), p: 0 }, { ...mergeOps(data), arr: [...data], cv: $('so-cv2'), out: $('so-c2'), p: 0 }];
    const big = (k) => { const d = shuffle(Array.from({ length: k }, (_, x) => x)); return [bubbleOps(d).c, mergeOps(d).c]; };
    const [b1, m1] = big(1000);
    $('so-sum').textContent = `Med ${m} tal: bubbelsortering ${algs[0].c.toLocaleString('sv-SE')} jämförelser, merge sort ${algs[1].c.toLocaleString('sv-SE')}. Med 1 000 tal: ${b1.toLocaleString('sv-SE')} mot ${m1.toLocaleString('sv-SE')}.`;
    const speed = Math.max(1, algs[0].c / 360); let budget = 0;
    const paint = (al) => {
      const g = al.cv.getContext('2d'); const W = al.cv.width, H = al.cv.height; g.clearRect(0, 0, W, H);
      const w = W / m; const done = al.p >= al.ops.length;
      g.fillStyle = done ? '#1f8a6f' : '#1f4e5f';
      al.arr.forEach((v, k) => { const h = (v / m) * (H - 6); g.fillRect(k * w + (w > 4 ? 1 : 0), H - h, Math.max(1, w - (w > 4 ? 2 : 0)), h); });
      al.out.textContent = `${Math.min(Math.floor(budget), al.c).toLocaleString('sv-SE')} jämf.${done ? ' ✓ klar' : ''}`;
    };
    const frame = () => {
      budget += speed;
      for (const al of algs) { while (al.p < al.ops.length && al.ops[al.p].c <= budget) { const o = al.ops[al.p++]; if (o.i !== undefined) al.arr[o.i] = o.v; } paint(al); }
      if (algs.some((al) => al.p < al.ops.length)) race = requestAnimationFrame(frame);
    };
    algs.forEach(paint); race = requestAnimationFrame(frame);
  };
  document.querySelectorAll('#so-n button').forEach((b) => { b.onclick = () => runRace(Number(b.dataset.n)); });
  $('so-swap').onclick = () => decide(true); $('so-keep').onclick = () => decide(false);
  draw();
}
