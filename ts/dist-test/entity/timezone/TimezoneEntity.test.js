"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
(0, utility_1.loadEnvLocal)(__dirname + '/../../../.env.local');
(0, node_test_1.describe)('TimezoneEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WORLD_TIME_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WORLD_TIME_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WorldTimeSDK.test();
        const ent = testsdk.Timezone();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('timezone hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.WorldTimeSDK.test(offline).Timezone().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.WorldTimeSDK.test(offline).Timezone()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.WorldTimeSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.Timezone().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.WorldTimeSDK.test().Timezone().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.WorldTimeSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.Timezone().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.Timezone().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.WorldTimeSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.Timezone().list({ "abbreviation": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WORLD_TIME_TEST_LIVE;
        for (const op of ['list', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'timezone.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "abbreviation": { "a": true, "h": "Abbreviation", "n": "abbreviation", "r": false, "sh": "The abbreviated name of the timezone", "t": "`$STRING`", "key$": "abbreviation", "index$": 0 }, "client_ip": { "a": true, "h": "Client Ip", "n": "client_ip", "r": false, "sh": "The IP address of the client", "t": "`$STRING`", "key$": "client_ip", "index$": 1 }, "datetime": { "a": true, "fo": "date-time", "h": "Datetime", "n": "datetime", "r": false, "sh": "The current datetime in ISO 8601 format", "t": "`$STRING`", "key$": "datetime", "index$": 2 }, "day_of_week": { "a": true, "h": "Day Of Week", "n": "day_of_week", "r": false, "sh": "The day of the week (0-6, where 0 is Sunday)", "t": "`$INTEGER`", "key$": "day_of_week", "index$": 3 }, "day_of_year": { "a": true, "h": "Day Of Year", "n": "day_of_year", "r": false, "sh": "The day of the year (1-365/366)", "t": "`$INTEGER`", "key$": "day_of_year", "index$": 4 }, "dst": { "a": true, "h": "Dst", "n": "dst", "r": false, "sh": "Whether daylight saving time is currently in effect", "t": "`$BOOLEAN`", "key$": "dst", "index$": 5 }, "dst_from": { "a": true, "fo": "date-time", "h": "Dst From", "n": "dst_from", "r": false, "sh": "The datetime when DST starts", "t": "`$STRING`", "key$": "dst_from", "index$": 6 }, "dst_offset": { "a": true, "h": "Dst Offset", "n": "dst_offset", "r": false, "sh": "The DST offset in seconds", "t": "`$INTEGER`", "key$": "dst_offset", "index$": 7 }, "dst_until": { "a": true, "fo": "date-time", "h": "Dst Until", "n": "dst_until", "r": false, "sh": "The datetime when DST ends", "t": "`$STRING`", "key$": "dst_until", "index$": 8 }, "id": { "a": true, "h": "Id", "n": "id", "r": false, "t": "`$STRING`", "key$": "id", "index$": 9 }, "raw_offset": { "a": true, "h": "Raw Offset", "n": "raw_offset", "r": false, "sh": "The raw offset from UTC in seconds", "t": "`$INTEGER`", "key$": "raw_offset", "index$": 10 }, "timezone": { "a": true, "h": "Timezone", "n": "timezone", "r": false, "sh": "The IANA timezone identifier", "t": "`$STRING`", "key$": "timezone", "index$": 11 }, "unixtime": { "a": true, "h": "Unixtime", "n": "unixtime", "r": false, "sh": "The current Unix timestamp", "t": "`$INTEGER`", "key$": "unixtime", "index$": 12 }, "utc_datetime": { "a": true, "fo": "date-time", "h": "Utc Datetime", "n": "utc_datetime", "r": false, "sh": "The current UTC datetime in ISO 8601 format", "t": "`$STRING`", "key$": "utc_datetime", "index$": 13 }, "utc_offset": { "a": true, "h": "Utc Offset", "n": "utc_offset", "r": false, "sh": "The UTC offset in ±HH:MM format", "t": "`$STRING`", "key$": "utc_offset", "index$": 14 }, "week_number": { "a": true, "h": "Week Number", "n": "week_number", "r": false, "sh": "The ISO week number of the year", "t": "`$INTEGER`", "key$": "week_number", "index$": 15 } }, "id": { "field": "id", "name": "id" }, "name": "timezone", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /timezone", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "GET", "o": "/timezone", "q": {}, "r": {}, "rs": { "alternatives": [{ "kind": "raw", "media": "text/plain" }], "kind": "json", "media": "application/json" }, "s": [{ "lit": "timezone" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /timezone/{area}/{location}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "America", "k": "param", "n": "area", "or": "area", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "New_York", "k": "param", "n": "location", "or": "location", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/timezone/{area}/{location}", "q": { "exist": ["area", "location"] }, "r": {}, "rs": { "alternatives": [{ "kind": "raw", "media": "text/plain" }], "kind": "json", "media": "application/json" }, "s": [{ "lit": "timezone" }, { "var": "area" }, { "var": "location" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /timezone/{area}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "Europe", "k": "param", "n": "id", "or": "area", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/timezone/{area}", "q": { "exist": ["id"] }, "r": { "param": { "area": "id" } }, "rs": { "alternatives": [{ "kind": "raw", "media": "text/plain" }], "kind": "json", "media": "application/json" }, "s": [{ "lit": "timezone" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "load" } }, "relations": { "ancestors": [] }, "key$": "timezone", "name__orig": "timezone", "Name": "Timezone", "name_": "timezone", "name-": "timezone", "NAME": "TIMEZONE", "index$": 1 }, { "active": true, "entity": "timezone", "key$": "BasicTimezoneFlow", "kind": "basic", "name": "BasicTimezoneFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "timezone_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "timezone_ref01", "srcdatavar": "timezone_ref01_data", "suffix": "_dt0" }, "m": { "id": "timezone01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-timezone_ref01" } }], "index$": 1 }] }, 'Timezone', { "GET /timezone": { "protocol": "http", "parameters": [] }, "GET /timezone/{area}/{location}": { "protocol": "http", "parameters": [{ "name": "area", "in": "path", "required": true, "description": "The timezone area (e.g., Europe, America, Asia)", "schema": { "type": "string" }, "example": "America", "index$": 0 }, { "name": "location", "in": "path", "required": true, "description": "The timezone location (e.g., New_York, Los_Angeles, London)", "schema": { "type": "string" }, "example": "New_York", "index$": 1 }] }, "GET /timezone/{area}": { "protocol": "http", "parameters": [{ "name": "area", "in": "path", "required": true, "description": "The timezone area (e.g., Europe, America, Asia, Africa, Pacific, etc.)", "schema": { "type": "string" }, "example": "Europe", "index$": 0 }] } }, { strict: LIVE_STRICT, t });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let timezone_ref01_data = Object.values(setup.data.existing.timezone)[0];
        // LIST
        const timezone_ref01_ent = client.Timezone();
        const timezone_ref01_match = {};
        const timezone_ref01_list = (await timezone_ref01_ent.list(timezone_ref01_match)).map((e) => e.data());
        // LOAD
        const timezone_ref01_match_dt0 = {};
        timezone_ref01_match_dt0.id = timezone_ref01_data.id;
        const timezone_ref01_data_dt0 = (await timezone_ref01_ent.load(timezone_ref01_match_dt0)).data();
        (0, node_assert_1.default)(timezone_ref01_data_dt0.id === timezone_ref01_data.id);
    });
});
// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true;
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/timezone/TimezoneTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WorldTimeSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['timezone01', 'timezone02', 'timezone03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WORLD_TIME_TEST_TIMEZONE_ENTID': idmap,
        'WORLD_TIME_TEST_LIVE': 'FALSE',
        'WORLD_TIME_TEST_EXPLAIN': 'FALSE',
    });
    idmap = env['WORLD_TIME_TEST_TIMEZONE_ENTID'];
    const live = 'TRUE' === env.WORLD_TIME_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WORLD_TIME_TEST_TIMEZONE_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.WorldTimeSDK(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
            {},
            // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
            // last entry is undefined, and basicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK undefined. Harmless
            // while there was nothing in that object; not harmless now.
            extra || {},
            { system: { fetch: transport.fetch } }
        ]));
    }
    const setup = {
        idmap,
        env,
        options,
        client,
        struct,
        data: entityData,
        explain: 'TRUE' === env.WORLD_TIME_TEST_EXPLAIN,
        live,
        transport,
        now: Date.now(),
    };
    return setup;
}
//# sourceMappingURL=TimezoneEntity.test.js.map