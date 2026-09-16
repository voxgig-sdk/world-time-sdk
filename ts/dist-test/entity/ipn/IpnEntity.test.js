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
(0, node_test_1.describe)('IpnEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when WORLD_TIME_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('WORLD_TIME_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.WorldTimeSDK.test();
        const ent = testsdk.Ipn();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.WORLD_TIME_TEST_LIVE;
        for (const op of ['load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'ipn.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": [{ "active": true, "name": "abbreviation", "req": false, "short": "The abbreviated name of the timezone", "type": "`$STRING`", "index$": 0 }, { "active": true, "name": "client_ip", "req": false, "short": "The IP address of the client", "type": "`$STRING`", "index$": 1 }, { "active": true, "format": "date-time", "name": "datetime", "req": false, "short": "The current datetime in ISO 8601 format", "type": "`$STRING`", "index$": 2 }, { "active": true, "name": "day_of_week", "req": false, "short": "The day of the week (0-6, where 0 is Sunday)", "type": "`$INTEGER`", "index$": 3 }, { "active": true, "name": "day_of_year", "req": false, "short": "The day of the year (1-365/366)", "type": "`$INTEGER`", "index$": 4 }, { "active": true, "name": "dst", "req": false, "short": "Whether daylight saving time is currently in effect", "type": "`$BOOLEAN`", "index$": 5 }, { "active": true, "format": "date-time", "name": "dst_from", "req": false, "short": "The datetime when DST starts", "type": "`$STRING`", "index$": 6 }, { "active": true, "name": "dst_offset", "req": false, "short": "The DST offset in seconds", "type": "`$INTEGER`", "index$": 7 }, { "active": true, "format": "date-time", "name": "dst_until", "req": false, "short": "The datetime when DST ends", "type": "`$STRING`", "index$": 8 }, { "active": true, "name": "raw_offset", "req": false, "short": "The raw offset from UTC in seconds", "type": "`$INTEGER`", "index$": 9 }, { "active": true, "name": "timezone", "req": false, "short": "The IANA timezone identifier", "type": "`$STRING`", "index$": 10 }, { "active": true, "name": "unixtime", "req": false, "short": "The current Unix timestamp", "type": "`$INTEGER`", "index$": 11 }, { "active": true, "format": "date-time", "name": "utc_datetime", "req": false, "short": "The current UTC datetime in ISO 8601 format", "type": "`$STRING`", "index$": 12 }, { "active": true, "name": "utc_offset", "req": false, "short": "The UTC offset in ±HH:MM format", "type": "`$STRING`", "index$": 13 }, { "active": true, "name": "week_number", "req": false, "short": "The ISO week number of the year", "type": "`$INTEGER`", "index$": 14 }], "name": "ipn", "op": { "load": { "input": "data", "name": "load", "points": [{ "active": true, "args": { "params": [{ "active": true, "example": "8.8.8.8", "kind": "param", "name": "ipv4", "orig": "ipv4", "reqd": true, "type": "`$STRING`", "index$": 0 }] }, "contract": { "id": "GET /ip/{ipv4}", "json": "{\"operationId\":\"getTimeBySpecificIP\",\"parameters\":[{\"description\":\"The IPv4 address to lookup\",\"example\":\"8.8.8.8\",\"in\":\"path\",\"name\":\"ipv4\",\"required\":true,\"schema\":{\"format\":\"ipv4\",\"type\":\"string\"}}],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"properties\":{\"abbreviation\":{\"description\":\"The abbreviated name of the timezone\",\"example\":\"EST\",\"type\":\"string\"},\"client_ip\":{\"description\":\"The IP address of the client\",\"example\":\"203.0.113.0\",\"type\":\"string\"},\"datetime\":{\"description\":\"The current datetime in ISO 8601 format\",\"example\":\"2024-01-15T10:30:45.123456-05:00\",\"format\":\"date-time\",\"type\":\"string\"},\"day_of_week\":{\"description\":\"The day of the week (0-6, where 0 is Sunday)\",\"example\":1,\"type\":\"integer\"},\"day_of_year\":{\"description\":\"The day of the year (1-365/366)\",\"example\":15,\"type\":\"integer\"},\"dst\":{\"description\":\"Whether daylight saving time is currently in effect\",\"example\":false,\"type\":\"boolean\"},\"dst_from\":{\"description\":\"The datetime when DST starts\",\"example\":\"2024-03-10T07:00:00+00:00\",\"format\":\"date-time\",\"nullable\":true,\"type\":\"string\"},\"dst_offset\":{\"description\":\"The DST offset in seconds\",\"example\":0,\"type\":\"integer\"},\"dst_until\":{\"description\":\"The datetime when DST ends\",\"example\":\"2024-11-03T06:00:00+00:00\",\"format\":\"date-time\",\"nullable\":true,\"type\":\"string\"},\"raw_offset\":{\"description\":\"The raw offset from UTC in seconds\",\"example\":-18000,\"type\":\"integer\"},\"timezone\":{\"description\":\"The IANA timezone identifier\",\"example\":\"America/New_York\",\"type\":\"string\"},\"unixtime\":{\"description\":\"The current Unix timestamp\",\"example\":1705327845,\"type\":\"integer\"},\"utc_datetime\":{\"description\":\"The current UTC datetime in ISO 8601 format\",\"example\":\"2024-01-15T15:30:45.123456+00:00\",\"format\":\"date-time\",\"type\":\"string\"},\"utc_offset\":{\"description\":\"The UTC offset in ±HH:MM format\",\"example\":\"-05:00\",\"type\":\"string\"},\"week_number\":{\"description\":\"The ISO week number of the year\",\"example\":3,\"type\":\"integer\"}},\"type\":\"object\"}}},\"description\":\"Successful response\"},\"404\":{\"description\":\"IP address not found or cannot be geolocated\"}},\"securitySource\":\"unspecified\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/ip/{ipv4}", "segments": [{ "lit": "ip" }, { "var": "ipv4" }], "select": { "exist": ["ipv4"] }, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "active": true, "args": {}, "contract": { "id": "GET /ip", "json": "{\"operationId\":\"getTimeByIP\",\"parameters\":[],\"protocol\":\"http\",\"responses\":{\"200\":{\"content\":{\"application/json\":{\"schema\":{\"properties\":{\"abbreviation\":{\"description\":\"The abbreviated name of the timezone\",\"example\":\"EST\",\"type\":\"string\"},\"client_ip\":{\"description\":\"The IP address of the client\",\"example\":\"203.0.113.0\",\"type\":\"string\"},\"datetime\":{\"description\":\"The current datetime in ISO 8601 format\",\"example\":\"2024-01-15T10:30:45.123456-05:00\",\"format\":\"date-time\",\"type\":\"string\"},\"day_of_week\":{\"description\":\"The day of the week (0-6, where 0 is Sunday)\",\"example\":1,\"type\":\"integer\"},\"day_of_year\":{\"description\":\"The day of the year (1-365/366)\",\"example\":15,\"type\":\"integer\"},\"dst\":{\"description\":\"Whether daylight saving time is currently in effect\",\"example\":false,\"type\":\"boolean\"},\"dst_from\":{\"description\":\"The datetime when DST starts\",\"example\":\"2024-03-10T07:00:00+00:00\",\"format\":\"date-time\",\"nullable\":true,\"type\":\"string\"},\"dst_offset\":{\"description\":\"The DST offset in seconds\",\"example\":0,\"type\":\"integer\"},\"dst_until\":{\"description\":\"The datetime when DST ends\",\"example\":\"2024-11-03T06:00:00+00:00\",\"format\":\"date-time\",\"nullable\":true,\"type\":\"string\"},\"raw_offset\":{\"description\":\"The raw offset from UTC in seconds\",\"example\":-18000,\"type\":\"integer\"},\"timezone\":{\"description\":\"The IANA timezone identifier\",\"example\":\"America/New_York\",\"type\":\"string\"},\"unixtime\":{\"description\":\"The current Unix timestamp\",\"example\":1705327845,\"type\":\"integer\"},\"utc_datetime\":{\"description\":\"The current UTC datetime in ISO 8601 format\",\"example\":\"2024-01-15T15:30:45.123456+00:00\",\"format\":\"date-time\",\"type\":\"string\"},\"utc_offset\":{\"description\":\"The UTC offset in ±HH:MM format\",\"example\":\"-05:00\",\"type\":\"string\"},\"week_number\":{\"description\":\"The ISO week number of the year\",\"example\":3,\"type\":\"integer\"}},\"type\":\"object\"}}},\"description\":\"Successful response\"}},\"securitySource\":\"unspecified\"}", "source": "openapi3", "version": 1 }, "kind": "http", "method": "GET", "orig": "/ip", "segments": [{ "lit": "ip" }], "select": {}, "transform": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "load" } }, "relations": { "ancestors": [["ip"]] }, "key$": "ipn", "name__orig": "ipn", "Name": "Ipn", "name_": "ipn", "name-": "ipn", "NAME": "IPN", "index$": 0 }, { "active": true, "entity": "ipn", "key$": "BasicIpnFlow", "kind": "basic", "name": "BasicIpnFlow", "param": {}, "step": [{ "active": true, "data": {}, "input": { "ref": "ipn_ref01", "srcdatavar": "ipn_ref01_data", "suffix": "_dt0" }, "match": {}, "op": "load", "spec": [], "valid": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-ipn_ref01" } }], "index$": 0 }] }, 'Ipn');
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let ipn_ref01_data = Object.values(setup.data.existing.ipn)[0];
        // LOAD: skipped — no entity id field and load requires path params.
        // Entity-var is declared here so later flow steps still compile.
        const ipn_ref01_ent = client.Ipn();
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/ipn/IpnTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.WorldTimeSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['ipn01', 'ipn02', 'ipn03', 'ip01', 'ip02', 'ip03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'WORLD_TIME_TEST_IPN_ENTID': idmap,
        'WORLD_TIME_TEST_LIVE': 'FALSE',
        'WORLD_TIME_TEST_EXPLAIN': 'FALSE',
    });
    idmap = env['WORLD_TIME_TEST_IPN_ENTID'];
    const live = 'TRUE' === env.WORLD_TIME_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['WORLD_TIME_TEST_IPN_ENTID'];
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
//# sourceMappingURL=IpnEntity.test.js.map