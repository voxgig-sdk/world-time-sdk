"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const __1 = require("..");
const definition_runner_1 = require("./definition-runner");
const utility_1 = require("./utility");
// Generated from the API definition, not from the model this SDK was built
// from: the route, the declared query parameters, the credential the security
// scheme names, and the definition's own response example.
const PLAN = [
    {
        "entity": "ipn",
        "accessor": "Ipn",
        "op": "load",
        "method": "GET",
        "path": "/ip/{ipv4}",
        "args": [
            {
                "name": "ipv4",
                "wire": "ipv4",
                "value": "8.8.8.8"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": null,
        "status": 200,
        "sample": {
            "abbreviation": "EST",
            "client_ip": "203.0.113.0",
            "datetime": "2024-01-15T10:30:45.123456-05:00",
            "day_of_week": 1,
            "day_of_year": 15,
            "dst": false,
            "dst_from": "2024-03-10T07:00:00+00:00",
            "dst_offset": 0,
            "dst_until": "2024-11-03T06:00:00+00:00",
            "raw_offset": -18000,
            "timezone": "America/New_York",
            "unixtime": 1705327845,
            "utc_datetime": "2024-01-15T15:30:45.123456+00:00",
            "utc_offset": "-05:00",
            "week_number": 3
        },
        "idField": "id"
    },
    {
        "entity": "ipn",
        "accessor": "Ipn",
        "op": "load",
        "method": "GET",
        "path": "/ip",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": null,
        "status": 200,
        "sample": {
            "abbreviation": "EST",
            "client_ip": "203.0.113.0",
            "datetime": "2024-01-15T10:30:45.123456-05:00",
            "day_of_week": 1,
            "day_of_year": 15,
            "dst": false,
            "dst_from": "2024-03-10T07:00:00+00:00",
            "dst_offset": 0,
            "dst_until": "2024-11-03T06:00:00+00:00",
            "raw_offset": -18000,
            "timezone": "America/New_York",
            "unixtime": 1705327845,
            "utc_datetime": "2024-01-15T15:30:45.123456+00:00",
            "utc_offset": "-05:00",
            "week_number": 3
        },
        "idField": "id"
    },
    {
        "entity": "timezone",
        "accessor": "Timezone",
        "op": "list",
        "method": "GET",
        "path": "/timezone",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json",
            "text/plain"
        ],
        "query": [],
        "queryArgs": [],
        "auth": null,
        "status": 200,
        "sample": [
            "Africa/Abidjan",
            "Africa/Accra",
            "America/New_York"
        ],
        "idField": "id"
    },
    {
        "entity": "timezone",
        "accessor": "Timezone",
        "op": "load",
        "method": "GET",
        "path": "/timezone/{area}/{location}",
        "args": [
            {
                "name": "area",
                "wire": "area",
                "value": "America"
            },
            {
                "name": "location",
                "wire": "location",
                "value": "New_York"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json",
            "text/plain"
        ],
        "query": [],
        "queryArgs": [],
        "auth": null,
        "status": 200,
        "sample": {
            "abbreviation": "EST",
            "client_ip": "203.0.113.0",
            "datetime": "2024-01-15T10:30:45.123456-05:00",
            "day_of_week": 1,
            "day_of_year": 15,
            "dst": false,
            "dst_from": "2024-03-10T07:00:00+00:00",
            "dst_offset": 0,
            "dst_until": "2024-11-03T06:00:00+00:00",
            "raw_offset": -18000,
            "timezone": "America/New_York",
            "unixtime": 1705327845,
            "utc_datetime": "2024-01-15T15:30:45.123456+00:00",
            "utc_offset": "-05:00",
            "week_number": 3
        },
        "idField": "id"
    },
    {
        "entity": "timezone",
        "accessor": "Timezone",
        "op": "load",
        "method": "GET",
        "path": "/timezone/{area}",
        "args": [
            {
                "name": "id",
                "wire": "area",
                "value": "Europe"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json",
            "text/plain"
        ],
        "query": [],
        "queryArgs": [],
        "auth": null,
        "status": 200,
        "sample": [
            "Europe/Amsterdam",
            "Europe/Berlin",
            "Europe/London"
        ],
        "idField": "id"
    }
];
(0, node_test_1.describe)('definition', () => {
    for (const point of PLAN) {
        (0, node_test_1.test)(point.entity + '.' + point.op + ' ' + point.method + ' ' + point.path, async (t) => {
            const control = (0, utility_1.isControlSkipped)('entityOp', point.entity + '.' + point.op, 'definition');
            if (control.skip) {
                t.skip(control.reason || 'skipped via sdk-test-control.json');
                return;
            }
            await (0, definition_runner_1.runDefinitionPoint)(__1.SDK, point);
        });
    }
});
//# sourceMappingURL=definition.test.js.map