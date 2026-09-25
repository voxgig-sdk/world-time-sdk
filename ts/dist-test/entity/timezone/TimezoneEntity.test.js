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
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WORLD_TIME_TEST_LIVE;
        for (const op of ['list', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'timezone.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "abbreviation": { "a": true, "h": "Abbreviation", "n": "abbreviation", "r": false, "sh": "The abbreviated name of the timezone", "t": "`$STRING`", "key$": "abbreviation", "index$": 0 }, "client_ip": { "a": true, "h": "Client Ip", "n": "client_ip", "r": false, "sh": "The IP address of the client", "t": "`$STRING`", "key$": "client_ip", "index$": 1 }, "datetime": { "a": true, "fo": "date-time", "h": "Datetime", "n": "datetime", "r": false, "sh": "The current datetime in ISO 8601 format", "t": "`$STRING`", "key$": "datetime", "index$": 2 }, "day_of_week": { "a": true, "h": "Day Of Week", "n": "day_of_week", "r": false, "sh": "The day of the week (0-6, where 0 is Sunday)", "t": "`$INTEGER`", "key$": "day_of_week", "index$": 3 }, "day_of_year": { "a": true, "h": "Day Of Year", "n": "day_of_year", "r": false, "sh": "The day of the year (1-365/366)", "t": "`$INTEGER`", "key$": "day_of_year", "index$": 4 }, "dst": { "a": true, "h": "Dst", "n": "dst", "r": false, "sh": "Whether daylight saving time is currently in effect", "t": "`$BOOLEAN`", "key$": "dst", "index$": 5 }, "dst_from": { "a": true, "fo": "date-time", "h": "Dst From", "n": "dst_from", "r": false, "sh": "The datetime when DST starts", "t": "`$STRING`", "key$": "dst_from", "index$": 6 }, "dst_offset": { "a": true, "h": "Dst Offset", "n": "dst_offset", "r": false, "sh": "The DST offset in seconds", "t": "`$INTEGER`", "key$": "dst_offset", "index$": 7 }, "dst_until": { "a": true, "fo": "date-time", "h": "Dst Until", "n": "dst_until", "r": false, "sh": "The datetime when DST ends", "t": "`$STRING`", "key$": "dst_until", "index$": 8 }, "id": { "a": true, "h": "Id", "n": "id", "r": false, "t": "`$STRING`", "key$": "id", "index$": 9 }, "raw_offset": { "a": true, "h": "Raw Offset", "n": "raw_offset", "r": false, "sh": "The raw offset from UTC in seconds", "t": "`$INTEGER`", "key$": "raw_offset", "index$": 10 }, "timezone": { "a": true, "h": "Timezone", "n": "timezone", "r": false, "sh": "The IANA timezone identifier", "t": "`$STRING`", "key$": "timezone", "index$": 11 }, "unixtime": { "a": true, "h": "Unixtime", "n": "unixtime", "r": false, "sh": "The current Unix timestamp", "t": "`$INTEGER`", "key$": "unixtime", "index$": 12 }, "utc_datetime": { "a": true, "fo": "date-time", "h": "Utc Datetime", "n": "utc_datetime", "r": false, "sh": "The current UTC datetime in ISO 8601 format", "t": "`$STRING`", "key$": "utc_datetime", "index$": 13 }, "utc_offset": { "a": true, "h": "Utc Offset", "n": "utc_offset", "r": false, "sh": "The UTC offset in ±HH:MM format", "t": "`$STRING`", "key$": "utc_offset", "index$": 14 }, "week_number": { "a": true, "h": "Week Number", "n": "week_number", "r": false, "sh": "The ISO week number of the year", "t": "`$INTEGER`", "key$": "week_number", "index$": 15 } }, "id": { "field": "id", "name": "id" }, "name": "timezone", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /timezone", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "GET", "o": "/timezone", "q": {}, "r": {}, "s": [{ "lit": "timezone" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /timezone/{area}/{location}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "America", "k": "param", "n": "area", "or": "area", "r": true, "t": "`$STRING`", "index$": 0 }, { "a": true, "ex": "New_York", "k": "param", "n": "location", "or": "location", "r": true, "t": "`$STRING`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/timezone/{area}/{location}", "q": { "exist": ["area", "location"] }, "r": {}, "s": [{ "lit": "timezone" }, { "var": "area" }, { "var": "location" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /timezone/{area}", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "Europe", "k": "param", "n": "id", "or": "area", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/timezone/{area}", "q": { "exist": ["id"] }, "r": { "param": { "area": "id" } }, "s": [{ "lit": "timezone" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" } }, "relations": { "ancestors": [] }, "key$": "timezone", "name__orig": "timezone", "Name": "Timezone", "name_": "timezone", "name-": "timezone", "NAME": "TIMEZONE", "index$": 1 }, { "active": true, "entity": "timezone", "key$": "BasicTimezoneFlow", "kind": "basic", "name": "BasicTimezoneFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "timezone_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "timezone_ref01", "srcdatavar": "timezone_ref01_data", "suffix": "_dt0" }, "m": { "id": "timezone01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-timezone_ref01" } }], "index$": 1 }] }, 'Timezone', { "GET /timezone": { "protocol": "http", "operationId": "listTimezones", "responses": { "200": { "description": "Successful response", "content": { "application/json": { "schema": { "type": "array", "items": { "type": "string", "key$": "items" }, "example": ["Africa/Abidjan", "Africa/Accra", "America/New_York", "Europe/London", "Asia/Tokyo"] } }, "text/plain": { "schema": { "type": "string" } } } } }, "parameters": [], "securitySource": "unspecified" }, "GET /timezone/{area}/{location}": { "protocol": "http", "operationId": "getTimeForTimezone", "responses": { "200": { "description": "Successful response", "content": { "application/json": { "schema": { "type": "object", "properties": { "abbreviation": { "description": "The abbreviated name of the timezone", "example": "EST", "key$": "abbreviation", "type": "string" }, "client_ip": { "description": "The IP address of the client", "example": "203.0.113.0", "key$": "client_ip", "type": "string" }, "datetime": { "description": "The current datetime in ISO 8601 format", "example": "2024-01-15T10:30:45.123456-05:00", "format": "date-time", "key$": "datetime", "type": "string" }, "day_of_week": { "description": "The day of the week (0-6, where 0 is Sunday)", "example": 1, "key$": "day_of_week", "type": "integer" }, "day_of_year": { "description": "The day of the year (1-365/366)", "example": 15, "key$": "day_of_year", "type": "integer" }, "dst": { "description": "Whether daylight saving time is currently in effect", "example": false, "key$": "dst", "type": "boolean" }, "dst_from": { "description": "The datetime when DST starts", "example": "2024-03-10T07:00:00+00:00", "format": "date-time", "key$": "dst_from", "nullable": true, "type": "string" }, "dst_offset": { "description": "The DST offset in seconds", "example": 0, "key$": "dst_offset", "type": "integer" }, "dst_until": { "description": "The datetime when DST ends", "example": "2024-11-03T06:00:00+00:00", "format": "date-time", "key$": "dst_until", "nullable": true, "type": "string" }, "raw_offset": { "description": "The raw offset from UTC in seconds", "example": -18000, "key$": "raw_offset", "type": "integer" }, "timezone": { "description": "The IANA timezone identifier", "example": "America/New_York", "key$": "timezone", "type": "string" }, "unixtime": { "description": "The current Unix timestamp", "example": 1705327845, "key$": "unixtime", "type": "integer" }, "utc_datetime": { "description": "The current UTC datetime in ISO 8601 format", "example": "2024-01-15T15:30:45.123456+00:00", "format": "date-time", "key$": "utc_datetime", "type": "string" }, "utc_offset": { "description": "The UTC offset in ±HH:MM format", "example": "-05:00", "key$": "utc_offset", "type": "string" }, "week_number": { "description": "The ISO week number of the year", "example": 3, "key$": "week_number", "type": "integer" } }, "x-ref": "#/components/schemas/TimeData", "index$": 0 } }, "text/plain": { "schema": { "type": "string" } } } }, "404": { "description": "Timezone not found" } }, "parameters": [{ "name": "area", "in": "path", "required": true, "description": "The timezone area (e.g., Europe, America, Asia)", "schema": { "type": "string" }, "example": "America", "index$": 0 }, { "name": "location", "in": "path", "required": true, "description": "The timezone location (e.g., New_York, Los_Angeles, London)", "schema": { "type": "string" }, "example": "New_York", "index$": 1 }], "securitySource": "unspecified" }, "GET /timezone/{area}": { "protocol": "http", "operationId": "listTimezonesForArea", "responses": { "200": { "description": "Successful response", "content": { "application/json": { "schema": { "type": "array", "items": { "type": "string", "key$": "items" }, "example": ["Europe/Amsterdam", "Europe/Berlin", "Europe/London", "Europe/Paris"] } }, "text/plain": { "schema": { "type": "string" } } } }, "404": { "description": "Area not found" } }, "parameters": [{ "name": "area", "in": "path", "required": true, "description": "The timezone area (e.g., Europe, America, Asia, Africa, Pacific, etc.)", "schema": { "type": "string" }, "example": "Europe", "index$": 0 }], "securitySource": "unspecified" } });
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