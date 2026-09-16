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
// AFTER the imports on purpose: TypeScript hoists `import` above any
// statement in the emitted CommonJS, so a loader placed above them would
// run only after every imported module had already been evaluated - and
// anything reading process.env at module scope would miss these values.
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
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WORLD_TIME_TEST_LIVE;
        for (const op of ['list', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'timezone.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": [{ "active": true, "name": "abbreviation", "req": false, "short": "The abbreviated name of the timezone", "type": "`$STRING`", "index$": 0 }, { "active": true, "name": "client_ip", "req": false, "short": "The IP address of the client", "type": "`$STRING`", "index$": 1 }, { "active": true, "format": "date-time", "name": "datetime", "req": false, "short": "The current datetime in ISO 8601 format", "type": "`$STRING`", "index$": 2 }, { "active": true, "name": "day_of_week", "req": false, "short": "The day of the week (0-6, where 0 is Sunday)", "type": "`$INTEGER`", "index$": 3 }, { "active": true, "name": "day_of_year", "req": false, "short": "The day of the year (1-365/366)", "type": "`$INTEGER`", "index$": 4 }, { "active": true, "name": "dst", "req": false, "short": "Whether daylight saving time is currently in effect", "type": "`$BOOLEAN`", "index$": 5 }, { "active": true, "format": "date-time", "name": "dst_from", "req": false, "short": "The datetime when DST starts", "type": "`$STRING`", "index$": 6 }, { "active": true, "name": "dst_offset", "req": false, "short": "The DST offset in seconds", "type": "`$INTEGER`", "index$": 7 }, { "active": true, "format": "date-time", "name": "dst_until", "req": false, "short": "The datetime when DST ends", "type": "`$STRING`", "index$": 8 }, { "active": true, "name": "id", "req": false, "type": "`$STRING`", "index$": 9 }, { "active": true, "name": "raw_offset", "req": false, "short": "The raw offset from UTC in seconds", "type": "`$INTEGER`", "index$": 10 }, { "active": true, "name": "timezone", "req": false, "short": "The IANA timezone identifier", "type": "`$STRING`", "index$": 11 }, { "active": true, "name": "unixtime", "req": false, "short": "The current Unix timestamp", "type": "`$INTEGER`", "index$": 12 }, { "active": true, "format": "date-time", "name": "utc_datetime", "req": false, "short": "The current UTC datetime in ISO 8601 format", "type": "`$STRING`", "index$": 13 }, { "active": true, "name": "utc_offset", "req": false, "short": "The UTC offset in ±HH:MM format", "type": "`$STRING`", "index$": 14 }, { "active": true, "name": "week_number", "req": false, "short": "The ISO week number of the year", "type": "`$INTEGER`", "index$": 15 }], "id": { "field": "id", "name": "id" }, "name": "timezone", "op": { "list": { "input": "data", "name": "list", "points": [{ "active": true, "args": {}, "contract": { "id": "GET /timezone", "json": "{\"operationId\":\"listTimezones\",\"parameters\":[],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"example\":[\"Africa/Abidjan\",\"Africa/Accra\",\"America/New_York\",\"Europe/London\",\"Asia/Tokyo\"],\"items\":{\"type\":\"string\"},\"type\":\"array\"}},\"text/plain\":{\"schema\":{\"type\":\"string\"}}},\"description\":\"Successful response\"}},\"securitySource\":\"unspecified\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/timezone", "segments": [{ "lit": "timezone" }], "select": {}, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "active": true, "args": { "params": [{ "active": true, "example": "America", "kind": "param", "name": "area", "orig": "area", "reqd": true, "type": "`$STRING`", "index$": 0 }, { "active": true, "example": "New_York", "kind": "param", "name": "location", "orig": "location", "reqd": true, "type": "`$STRING`", "index$": 1 }] }, "contract": { "id": "GET /timezone/{area}/{location}", "json": "{\"operationId\":\"getTimeForTimezone\",\"parameters\":[{\"description\":\"The timezone area (e.g., Europe, America, Asia)\",\"example\":\"America\",\"in\":\"path\",\"name\":\"area\",\"required\":true,\"schema\":{\"type\":\"string\"}},{\"description\":\"The timezone location (e.g., New_York, Los_Angeles, London)\",\"example\":\"New_York\",\"in\":\"path\",\"name\":\"location\",\"required\":true,\"schema\":{\"type\":\"string\"}}],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"properties\":{\"abbreviation\":{\"description\":\"The abbreviated name of the timezone\",\"example\":\"EST\",\"type\":\"string\"},\"client_ip\":{\"description\":\"The IP address of the client\",\"example\":\"203.0.113.0\",\"type\":\"string\"},\"datetime\":{\"description\":\"The current datetime in ISO 8601 format\",\"example\":\"2024-01-15T10:30:45.123456-05:00\",\"format\":\"date-time\",\"type\":\"string\"},\"day_of_week\":{\"description\":\"The day of the week (0-6, where 0 is Sunday)\",\"example\":1,\"type\":\"integer\"},\"day_of_year\":{\"description\":\"The day of the year (1-365/366)\",\"example\":15,\"type\":\"integer\"},\"dst\":{\"description\":\"Whether daylight saving time is currently in effect\",\"example\":false,\"type\":\"boolean\"},\"dst_from\":{\"description\":\"The datetime when DST starts\",\"example\":\"2024-03-10T07:00:00+00:00\",\"format\":\"date-time\",\"nullable\":true,\"type\":\"string\"},\"dst_offset\":{\"description\":\"The DST offset in seconds\",\"example\":0,\"type\":\"integer\"},\"dst_until\":{\"description\":\"The datetime when DST ends\",\"example\":\"2024-11-03T06:00:00+00:00\",\"format\":\"date-time\",\"nullable\":true,\"type\":\"string\"},\"raw_offset\":{\"description\":\"The raw offset from UTC in seconds\",\"example\":-18000,\"type\":\"integer\"},\"timezone\":{\"description\":\"The IANA timezone identifier\",\"example\":\"America/New_York\",\"type\":\"string\"},\"unixtime\":{\"description\":\"The current Unix timestamp\",\"example\":1705327845,\"type\":\"integer\"},\"utc_datetime\":{\"description\":\"The current UTC datetime in ISO 8601 format\",\"example\":\"2024-01-15T15:30:45.123456+00:00\",\"format\":\"date-time\",\"type\":\"string\"},\"utc_offset\":{\"description\":\"The UTC offset in ±HH:MM format\",\"example\":\"-05:00\",\"type\":\"string\"},\"week_number\":{\"description\":\"The ISO week number of the year\",\"example\":3,\"type\":\"integer\"}},\"type\":\"object\"}},\"text/plain\":{\"schema\":{\"type\":\"string\"}}},\"description\":\"Successful response\"},\"404\":{\"description\":\"Timezone not found\"}},\"securitySource\":\"unspecified\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/timezone/{area}/{location}", "segments": [{ "lit": "timezone" }, { "var": "area" }, { "var": "location" }], "select": { "exist": ["area", "location"] }, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "active": true, "args": { "params": [{ "active": true, "example": "Europe", "kind": "param", "name": "id", "orig": "area", "reqd": true, "type": "`$STRING`", "index$": 0 }] }, "contract": { "id": "GET /timezone/{area}", "json": "{\"operationId\":\"listTimezonesForArea\",\"parameters\":[{\"description\":\"The timezone area (e.g., Europe, America, Asia, Africa, Pacific, etc.)\",\"example\":\"Europe\",\"in\":\"path\",\"name\":\"area\",\"required\":true,\"schema\":{\"type\":\"string\"}}],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"example\":[\"Europe/Amsterdam\",\"Europe/Berlin\",\"Europe/London\",\"Europe/Paris\"],\"items\":{\"type\":\"string\"},\"type\":\"array\"}},\"text/plain\":{\"schema\":{\"type\":\"string\"}}},\"description\":\"Successful response\"},\"404\":{\"description\":\"Area not found\"}},\"securitySource\":\"unspecified\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/timezone/{area}", "rename": { "param": { "area": "id" } }, "segments": [{ "lit": "timezone" }, { "var": "id" }], "select": { "exist": ["id"] }, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" } }, "relations": { "ancestors": [["timezone"]] }, "key$": "timezone", "name__orig": "timezone", "Name": "Timezone", "name_": "timezone", "name-": "timezone", "NAME": "TIMEZONE", "index$": 1 }, { "active": true, "entity": "timezone", "key$": "BasicTimezoneFlow", "kind": "basic", "name": "BasicTimezoneFlow", "param": {}, "step": [{ "active": true, "data": {}, "input": {}, "match": {}, "op": "list", "spec": [], "valid": [{ "apply": "ItemExists", "def": { "ref": "timezone_ref01" } }], "index$": 0 }, { "active": true, "data": {}, "input": { "ref": "timezone_ref01", "srcdatavar": "timezone_ref01_data", "suffix": "_dt0" }, "match": { "id": "timezone01" }, "op": "load", "spec": [], "valid": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-timezone_ref01" } }], "index$": 1 }] }, 'Timezone');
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
    let idmap = transform(['timezone01', 'timezone02', 'timezone03', 'timezone01', 'timezone02', 'timezone03'], {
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