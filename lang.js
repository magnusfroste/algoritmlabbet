'use strict';
// A tiny Swedish pseudo-code language for the app: parse a program, run it and record every step
// (which line, the variables, what has been written, the time). Nothing is evaluated with eval().
//   x = 5            skriv x            vänta 2
//   om x > 3:        annars om …:       annars:
//   upprepa 3 gånger:   för i från 1 till 5:   medan x < 10:
//   funktion dubbla(n):   returnera n * 2
// Expressions: numbers, "text", sant/falskt, + - * / %, == != < > <= >=, och, eller, inte, calls.
const Lang = (() => {
  const NAME = '[\\p{L}_][\\p{L}\\p{N}_]*';
  const WORDS = ['och', 'eller', 'inte', 'sant', 'falskt'];
  class RunError extends Error { constructor(msg, line) { super(msg); this.line = line; } }
  class Ret { constructor(v) { this.v = v; } }

  const show = (v, raw) => {
    if (typeof v === 'number') return String(Math.round(v * 1e4) / 1e4).replace('.', ',');
    if (typeof v === 'boolean') return v ? 'sant' : 'falskt';
    if (typeof v === 'string') return raw ? v : `"${v}"`;
    return String(v);
  };

  function tokenize(s, line) {
    const toks = []; let i = 0;
    const re = new RegExp(`\\s*(?:(\\d+(?:\\.\\d+)?)|("[^"]*")|(${NAME})|(==|!=|<=|>=|[-+*/%<>(),]))`, 'uy');
    while (i < s.length) {
      if (!s.slice(i).trim()) break;
      re.lastIndex = i; const m = re.exec(s);
      if (!m) throw new RunError(`Förstår inte "${s.slice(i).trim()}"`, line);
      i = re.lastIndex;
      if (m[1]) toks.push({ t: 'num', v: Number(m[1]) });
      else if (m[2]) toks.push({ t: 'str', v: m[2].slice(1, -1) });
      else if (m[3]) toks.push({ t: WORDS.includes(m[3]) ? m[3] : 'name', v: m[3] });
      else toks.push({ t: m[4] });
    }
    return toks;
  }

  function parseExpr(s, line) {
    const toks = tokenize(s, line); let p = 0;
    const peek = () => toks[p]?.t;
    const eat = (t) => { if (peek() !== t) throw new RunError(`Det saknas "${t}"`, line); p++; };
    const bin = (next, ops) => () => { let a = next(); while (ops.includes(peek())) { const op = toks[p++].t; a = { k: 'bin', op, a, b: next() }; } return a; };
    const primary = () => {
      const tk = toks[p++];
      if (!tk) throw new RunError('Raden tar slut för tidigt', line);
      if (tk.t === 'num' || tk.t === 'str') return { k: 'val', v: tk.v };
      if (tk.t === 'sant' || tk.t === 'falskt') return { k: 'val', v: tk.t === 'sant' };
      if (tk.t === '(') { const e = or(); eat(')'); return e; }
      if (tk.t === '-') return { k: 'neg', a: primary() };
      if (tk.t === 'name') {
        if (peek() !== '(') return { k: 'var', name: tk.v };
        p++; const args = [];
        if (peek() !== ')') { args.push(or()); while (peek() === ',') { p++; args.push(or()); } }
        eat(')'); return { k: 'call', name: tk.v, args };
      }
      throw new RunError(`Oväntat "${tk.v ?? tk.t}"`, line);
    };
    const mul = bin(primary, ['*', '/', '%']);
    const add = bin(mul, ['+', '-']);
    const cmp = bin(add, ['==', '!=', '<', '>', '<=', '>=']);
    const not = () => { if (peek() === 'inte') { p++; return { k: 'not', a: not() }; } return cmp(); };
    const and = bin(not, ['och']);
    const or = bin(and, ['eller']);
    const e = or();
    if (p < toks.length) throw new RunError(`Oväntat "${toks[p].v ?? toks[p].t}"`, line);
    return e;
  }

  const N = NAME;
  const RX = {
    if: /^om (.+):$/u, elif: /^annars om (.+):$/u, rep: /^upprepa (.+) gånger:$/u,
    for: new RegExp(`^för (${N}) från (.+) till (.+):$`, 'u'), while: /^medan (.+):$/u,
    def: new RegExp(`^funktion (${N})\\((.*)\\):$`, 'u'), ret: /^returnera (.+)$/u,
    print: /^skriv (.+)$/u, wait: /^vänta (.+)$/u, set: new RegExp(`^(${N}) = (.+)$`, 'u'),
  };

  function parse(lines) {
    const rows = lines.map((text, i) => ({ i, ind: text.match(/^ */)[0].length, s: text.replace(/\s+#.*$/, '').trim() }))
      .filter((r) => r.s && !r.s.startsWith('#'));
    let p = 0;
    const block = (ind) => {
      const out = [];
      while (p < rows.length && rows[p].ind === ind) out.push(stmt(ind));
      return out;
    };
    const sub = (r) => {
      if (p >= rows.length || rows[p].ind <= r.ind) throw new RunError('Raderna efter ":" ska vara indragna', r.i);
      const b = block(rows[p].ind);
      if (p < rows.length && rows[p].ind > r.ind) throw new RunError('Fel indrag', rows[p].i);
      return b;
    };
    function stmt(ind) {
      const r = rows[p++]; const s = r.s; const L = r.i; const E = (x) => parseExpr(x, L); let m;
      if ((m = s.match(RX.if))) {
        const node = { k: 'if', line: L, arms: [{ cond: E(m[1]), src: m[1], line: L, body: sub(r) }] };
        while (p < rows.length && rows[p].ind === ind && rows[p].s.startsWith('annars')) {
          const r2 = rows[p++]; let m2;
          if ((m2 = r2.s.match(RX.elif))) node.arms.push({ cond: parseExpr(m2[1], r2.i), src: m2[1], line: r2.i, body: sub(r2) });
          else if (r2.s === 'annars:') { node.arms.push({ cond: null, line: r2.i, body: sub(r2) }); break; }
          else throw new RunError('Förstår inte raden', r2.i);
        }
        return node;
      }
      if (s.startsWith('annars')) throw new RunError('"annars" utan "om" före', L);
      if ((m = s.match(RX.rep))) return { k: 'rep', line: L, n: E(m[1]), body: sub(r) };
      if ((m = s.match(RX.for))) return { k: 'for', line: L, name: m[1], from: E(m[2]), to: E(m[3]), body: sub(r) };
      if ((m = s.match(RX.while))) return { k: 'while', line: L, cond: E(m[1]), src: m[1], body: sub(r) };
      if ((m = s.match(RX.def))) return { k: 'def', line: L, name: m[1], params: m[2].split(',').map((x) => x.trim()).filter(Boolean), body: sub(r) };
      if ((m = s.match(RX.ret))) return { k: 'ret', line: L, e: E(m[1]) };
      if ((m = s.match(RX.print))) return { k: 'print', line: L, e: E(m[1]) };
      if ((m = s.match(RX.wait))) return { k: 'wait', line: L, e: E(m[1]) };
      if ((m = s.match(RX.set))) return { k: 'set', line: L, name: m[1], e: E(m[2]) };
      throw new RunError('Förstår inte raden', L);
    }
    const prog = block(0);
    if (p < rows.length) throw new RunError('Fel indrag', rows[p].i);
    return prog;
  }

  // run(lines, startValues, { max, clock }) -> { trace, out, vars, time, error, errorLine }
  // clock: true gives the variable tid (seconds so far), which vänta moves on.
  function run(lines, init = {}, opts = {}) {
    const max = opts.max || 500;
    const trace = []; const out = []; let t = 0;
    const funcs = {}; const globals = { ...init }; if (opts.clock) globals.tid = 0;
    const stack = [{ name: null, vars: globals }];
    const frame = () => stack[stack.length - 1];
    const snap = (line, note) => {
      if (trace.length >= max) throw new RunError(`Programmet tar aldrig slut – det har kört ${max} steg utan att bli klart.`, line);
      const f = frame(); trace.push({ line, vars: { ...f.vars }, fn: f.name, out: [...out], t, note: note || '' });
    };
    const get = (name, line) => {
      const f = frame(); if (name in f.vars) return f.vars[name];
      if (name in globals) return globals[name];
      throw new RunError(`Variabeln ${name} har inget värde än`, line);
    };
    const num = (v, line) => { if (typeof v !== 'number') throw new RunError(`${show(v)} är inget tal`, line); return v; };
    const truthy = (v) => v === true || (typeof v === 'number' && v !== 0) || (typeof v === 'string' && v !== '');
    const tidy = (x) => Math.round(x * 1e9) / 1e9;
    function ev(e, line) {
      switch (e.k) {
        case 'val': return e.v;
        case 'var': return get(e.name, line);
        case 'neg': return -num(ev(e.a, line), line);
        case 'not': return !truthy(ev(e.a, line));
        case 'call': return call(e.name, e.args.map((a) => ev(a, line)), line);
        default: {
          if (e.op === 'och') return truthy(ev(e.a, line)) && truthy(ev(e.b, line));
          if (e.op === 'eller') return truthy(ev(e.a, line)) || truthy(ev(e.b, line));
          const a = ev(e.a, line); const b = ev(e.b, line);
          switch (e.op) {
            case '+': return typeof a === 'string' || typeof b === 'string' ? show(a, true) + show(b, true) : tidy(num(a, line) + num(b, line));
            case '-': return tidy(num(a, line) - num(b, line));
            case '*': return tidy(num(a, line) * num(b, line));
            case '/': if (num(b, line) === 0) throw new RunError('Det går inte att dela med noll', line); return tidy(num(a, line) / b);
            case '%': if (num(b, line) === 0) throw new RunError('Det går inte att dela med noll', line); return num(a, line) % b;
            case '==': return a === b;
            case '!=': return a !== b;
            case '<': return num(a, line) < num(b, line);
            case '>': return num(a, line) > num(b, line);
            case '<=': return num(a, line) <= num(b, line);
            default: return num(a, line) >= num(b, line);
          }
        }
      }
    }
    function call(name, args, line) {
      const f = funcs[name];
      if (!f) throw new RunError(`Funktionen ${name} finns inte`, line);
      if (args.length !== f.params.length) throw new RunError(`${name} vill ha ${f.params.length} värden`, line);
      if (stack.length > 30) throw new RunError('För många anrop i varandra', line);
      const vars = {}; f.params.forEach((pn, i) => { vars[pn] = args[i]; });
      stack.push({ name, vars });
      let v;
      try { snap(f.line, `${name}(${args.map((a) => show(a)).join(', ')}) anropas`); exec(f.body); }
      catch (r) { if (r instanceof Ret) v = r.v; else throw r; }
      finally { stack.pop(); }
      if (v === undefined) throw new RunError(`Funktionen ${name} returnerar inget`, f.line);
      return v;
    }
    function exec(stmts) {
      for (const s of stmts) {
        switch (s.k) {
          case 'set': frame().vars[s.name] = ev(s.e, s.line); snap(s.line, `${s.name} får värdet ${show(frame().vars[s.name])}`); break;
          case 'print': { const v = ev(s.e, s.line); out.push(show(v, true)); snap(s.line, `skriver ${show(v, true)}`); break; }
          case 'wait': { const v = num(ev(s.e, s.line), s.line); t = tidy(t + v); if (opts.clock) globals.tid = t; snap(s.line, `${show(v)} s går`); break; }
          case 'def': funcs[s.name] = s; snap(s.line, `funktionen ${s.name} finns nu`); break;
          case 'ret': { if (stack.length < 2) throw new RunError('returnera står utanför en funktion', s.line); const v = ev(s.e, s.line); snap(s.line, `returnerar ${show(v)}`); throw new Ret(v); }
          case 'if':
            for (const arm of s.arms) {
              if (!arm.cond) { snap(arm.line, 'inget villkor stämde – annars körs'); exec(arm.body); break; }
              const c = truthy(ev(arm.cond, arm.line));
              snap(arm.line, `${arm.src} → ${c ? 'sant' : 'falskt'}`);
              if (c) { exec(arm.body); break; }
            }
            break;
          case 'rep': {
            const n = num(ev(s.n, s.line), s.line);
            if (n < 1) snap(s.line, '0 varv – inget upprepas');
            for (let k = 1; k <= n; k++) { snap(s.line, `varv ${k} av ${n}`); exec(s.body); }
            break;
          }
          case 'for': {
            const a = num(ev(s.from, s.line), s.line); const b = num(ev(s.to, s.line), s.line);
            for (let i = a; i <= b; i++) { frame().vars[s.name] = i; snap(s.line, `${s.name} = ${show(i)}`); exec(s.body); }
            snap(s.line, `${s.name} har gått till ${show(b)} – loopen är klar`);
            break;
          }
          default:
            for (;;) {
              const c = truthy(ev(s.cond, s.line));
              snap(s.line, `${s.src} → ${c ? 'sant' : 'falskt'}`);
              if (!c) break;
              exec(s.body);
            }
        }
      }
    }
    let error = null; let errorLine = -1;
    try { exec(parse(lines)); }
    catch (e) {
      if (e instanceof Ret) { error = 'returnera står utanför en funktion'; }
      else if (e instanceof RunError) { error = e.message; errorLine = e.line; }
      else throw e;
    }
    return { trace, out, vars: globals, time: t, error, errorLine };
  }

  return { run, show, parse };
})();
if (typeof module !== 'undefined') module.exports = Lang;
