"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldTimeError = void 0;
class WorldTimeError extends Error {
    isWorldTimeError = true;
    sdk = 'WorldTime';
    code;
    ctx;
    status = -1;
    // `err.notFound` rather than a magic number at every call site.
    get notFound() { return 404 === this.status; }
    constructor(code, msg, ctx) {
        super(msg);
        this.code = code;
        this.ctx = ctx;
    }
}
exports.WorldTimeError = WorldTimeError;
//# sourceMappingURL=WorldTimeError.js.map