export function parseCharter(input) {
    const errors = [];
    if (!input || typeof input !== 'object')
        throw new Error('Charter must be a JSON object');
    const letters = input.letters;
    if (!Array.isArray(letters) || letters.length < 2 || letters.length > 12 || new Set(letters).size !== letters.length || letters.some(x => typeof x !== 'string' || !/^[A-Z]{1,12}$/.test(x) || x === 'TRUE'))
        throw new Error('letters must contain 2–12 distinct uppercase names (1–12 characters); TRUE is reserved');
    const rules = [];
    if (!Array.isArray(input.rules) || input.rules.length > 24)
        throw new Error('rules must be an array with at most 24 entries');
    input.rules.forEach((src, i) => {
        const m = /^\s*([A-Z][A-Z0-9]{0,11})\s*:\s*([A-Z]{1,12})\s*<-\s*(TRUE|!?[A-Z]{1,12}(?:\s*&\s*!?[A-Z]{1,12}){0,3})\s*$/.exec(src);
        if (!m) {
            errors.push({ rule: i + 1, position: 1, message: 'Invalid rule syntax', source: src });
            return;
        }
        const [, id, head, body] = m;
        if (rules.some(r => r.id === id)) {
            errors.push({ rule: i + 1, position: 1, message: `Duplicate rule identifier ${id}`, source: src });
            return;
        }
        if (!letters.includes(head)) {
            errors.push({ rule: i + 1, position: src.indexOf(head) + 1, message: `Unknown head ${head}`, source: src });
            return;
        }
        const literals = body === 'TRUE' ? [] : body.split('&').map(x => { const s = x.trim(); return { name: s.replace(/^!/, '').trim(), negated: s.startsWith('!') }; });
        const seen = new Set();
        for (const l of literals) {
            if (!letters.includes(l.name)) {
                errors.push({ rule: i + 1, position: src.indexOf(l.name) + 1, message: `Unknown letter ${l.name}`, source: src });
                break;
            }
            if (seen.has(l.name)) {
                errors.push({ rule: i + 1, position: src.indexOf(l.name) + 1, message: `Duplicate or opposing literal ${l.name}`, source: src });
                break;
            }
            seen.add(l.name);
        }
        if (!errors.some(e => e.rule === i + 1))
            rules.push({ id, head, literals, source: src });
    });
    if (errors.length) {
        const e = new Error('Charter contains invalid rules');
        e.diagnostics = errors;
        throw e;
    }
    const list = (key) => { const a = input[key] ?? []; if (!Array.isArray(a) || new Set(a).size !== a.length || a.some(x => !letters.includes(x)))
        throw new Error(`${key} must contain distinct declared letters`); return a; };
    const required = list('required'), forbidden = list('forbidden');
    if (required.some(x => forbidden.includes(x)))
        throw new Error('required and forbidden must be disjoint');
    const starts = input.starts ?? [];
    if (!Array.isArray(starts) || starts.length < 1 || starts.length > 4)
        throw new Error('starts must contain 1–4 register words');
    const validWord = w => typeof w === 'string' && w.length === letters.length && /^[01]+$/.test(w);
    if (starts.some(w => !validWord(w)) || new Set(starts).size !== starts.length)
        throw new Error('starts must be distinct bit words matching letters');
    const alarm = list('alarm');
    if (!alarm.length)
        throw new Error('alarm must not be empty');
    const permits = input.permits ?? [];
    if (!Array.isArray(permits) || permits.length > 8)
        throw new Error('permits must contain at most 8 entries');
    return { title: String(input.title ?? 'Untitled Charter'), letters: [...letters], rules, starts: [...starts], required, forbidden, alarm, permits, original: input };
}
export function requestedWord(c, word, rules = c.rules) {
    const present = new Set(c.letters.filter((_, i) => word[i] === '1'));
    return c.letters.map(letter => rules.some(r => r.head === letter && r.literals.every(l => l.negated ? !present.has(l.name) : present.has(l.name))) ? '1' : '0').join('');
}
export function analyse(c) {
    const n = c.letters.length, fixed = [], grounded = [], details = [];
    for (let x = 0; x < 2 ** n; x++) {
        const w = x.toString(2).padStart(n, '0');
        if (requestedWord(c, w) !== w)
            continue;
        fixed.push(w);
        const S = new Set(c.letters.filter((_, i) => w[i] === '1'));
        const surviving = c.rules.filter(r => !r.literals.some(l => l.negated && S.has(l.name))).map(r => ({ ...r, literals: r.literals.filter(l => !l.negated) }));
        const derived = new Set(), rounds = [];
        let round = 0;
        while (true) {
            const add = surviving.filter(r => !derived.has(r.head) && r.literals.every(l => derived.has(l.name))).map(r => r.head).filter((h, i, a) => a.indexOf(h) === i);
            if (!add.length)
                break;
            round++;
            for (const h of add)
                derived.add(h);
            rounds.push({ round, letters: add });
        }
        const isGrounded = [...S].every(l => derived.has(l));
        if (isGrounded)
            grounded.push(w);
        details.push({ word: w, grounded: isGrounded, rounds, originless: [...S].filter(l => !derived.has(l)), survivingRules: surviving.map(r => r.id) });
    }
    const reachable = new Map();
    for (const start of c.starts) {
        const q = [start], seen = new Set([start]), edges = [];
        while (q.length) {
            const w = q.shift(), want = requestedWord(c, w);
            for (let i = 0; i < n; i++)
                if (w[i] !== want[i]) {
                    const next = w.slice(0, i) + want[i] + w.slice(i + 1);
                    edges.push({ from: w, to: next, letter: c.letters[i] });
                    if (!seen.has(next)) {
                        seen.add(next);
                        q.push(next);
                    }
                }
        }
        reachable.set(start, { words: [...seen].sort(), edges });
    }
    return { fixed, grounded, classification: fixed.length === 0 ? 'No fixed register' : grounded.length === 0 ? 'Fixed but ungrounded' : grounded.length === 1 ? 'Unique grounded' : 'Multiple grounded', details, graphs: [...reachable].map(([start, g]) => ({ start, ...g })) };
}
export function canonicalCharter(c) { return { ...c.original, rules: [...c.rules].sort((a, b) => a.id.localeCompare(b.id)).map(r => r.source) }; }
//# sourceMappingURL=interpreter.js.map