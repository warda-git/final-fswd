var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
import * as engine from '../../shared/interpreter.js';
let PostmarkService = class PostmarkService {
    constructor() {
        this.charters = new Map();
        this.hearings = new Map();
    }
    analyse(input) { const charter = engine.parseCharter(input); return { charter, analysis: engine.analyse(charter) }; }
    saveCharter(id, input) { const result = this.analyse(input); this.charters.set(id, result.charter); return result; }
    getCharter(id) { return this.charters.get(id) || null; }
    open(id, startIndex = 0) { const c = this.charters.get(id); if (!c)
        throw new Error('Charter not found'); if (startIndex < 0 || startIndex >= c.starts.length)
        throw new Error('Invalid start index'); const h = { id, status: 'Active', version: 1, trace: [c.starts[startIndex]], decisions: [{ version: 1, action: 'open' }] }; this.hearings.set(id, h); return h; }
    deliver(id, letter) { const h = this.hearings.get(id), c = this.charters.get(id); if (!h || h.status !== 'Active')
        throw new Error('Hearing is not active'); const w = h.trace[h.trace.length - 1], want = engine.requestedWord(c, w), i = c.letters.indexOf(letter); if (i < 0 || w[i] === want[i])
        throw new Error('Letter is not currently enabled'); const next = w.slice(0, i) + want[i] + w.slice(i + 1); h.version++; h.trace.push(next); h.decisions.push({ version: h.version, action: 'deliver', letter, word: next }); return h; }
    transition(id, status) { const h = this.hearings.get(id); if (!h)
        throw new Error('Hearing not found'); if (status === 'Sealed' && h.status !== 'Active')
        throw new Error('Only active hearings can be sealed'); if (status === 'Published' && h.status !== 'Sealed')
        throw new Error('Only sealed hearings can be published'); h.status = status; h.version++; h.decisions.push({ version: h.version, action: status.toLowerCase() }); return h; }
};
PostmarkService = __decorate([
    Injectable()
], PostmarkService);
export { PostmarkService };
//# sourceMappingURL=postmark.service.js.map