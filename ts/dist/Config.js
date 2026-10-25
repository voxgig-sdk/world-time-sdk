"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const RatelimitFeature_1 = require("./feature/ratelimit/RatelimitFeature");
const RetryFeature_1 = require("./feature/retry/RetryFeature");
const TestFeature_1 = require("./feature/test/TestFeature");
const TimeoutFeature_1 = require("./feature/timeout/TimeoutFeature");
const FEATURE_CLASS = {
    ratelimit: RatelimitFeature_1.RatelimitFeature,
    retry: RetryFeature_1.RetryFeature,
    test: TestFeature_1.TestFeature,
    timeout: TimeoutFeature_1.TimeoutFeature,
};
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'WorldTime',
        slug: "world-time",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        ratelimit: {
            "options": {
                "active": false,
                "burst": 5,
                "rate": 5
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        retry: {
            "options": {
                "active": false,
                "factor": 2,
                "maxDelay": 2000,
                "minDelay": 50,
                "retries": 2,
                "statuses": [
                    408,
                    425,
                    429,
                    500,
                    502,
                    503,
                    504
                ]
            },
            "optspec": {
                "jitter": "`$BOOLEAN`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        test: {
            "options": {
                "active": false
            },
            "optspec": {
                "entity": "`$MAP`",
                "net": "`$MAP`"
            },
            "strict": false,
            "transport": "base"
        },
        timeout: {
            "options": {
                "active": false,
                "ms": 30000
            },
            "optspec": {
                "clearTimer": "`$FUNCTION`",
                "now": "`$FUNCTION`",
                "setTimer": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
    };
    options = {
        base: "https://worldtimeapi.org/api",
        headers: {
            "content-type": "application/json"
        },
        entity: {
            ipn: {},
            timezone: {},
        }
    };
    entity = {
        "ipn": {
            "fields": [
                {
                    "name": "abbreviation",
                    "title": "Abbreviation",
                    "type": "`$STRING`",
                    "short": "The abbreviated name of the timezone"
                },
                {
                    "name": "client_ip",
                    "title": "Client Ip",
                    "type": "`$STRING`",
                    "short": "The IP address of the client"
                },
                {
                    "name": "datetime",
                    "title": "Datetime",
                    "type": "`$STRING`",
                    "short": "The current datetime in ISO 8601 format",
                    "format": "date-time"
                },
                {
                    "name": "day_of_week",
                    "title": "Day Of Week",
                    "type": "`$INTEGER`",
                    "short": "The day of the week (0-6, where 0 is Sunday)"
                },
                {
                    "name": "day_of_year",
                    "title": "Day Of Year",
                    "type": "`$INTEGER`",
                    "short": "The day of the year (1-365/366)"
                },
                {
                    "name": "dst",
                    "title": "Dst",
                    "type": "`$BOOLEAN`",
                    "short": "Whether daylight saving time is currently in effect"
                },
                {
                    "name": "dst_from",
                    "title": "Dst From",
                    "type": "`$STRING`",
                    "short": "The datetime when DST starts",
                    "format": "date-time"
                },
                {
                    "name": "dst_offset",
                    "title": "Dst Offset",
                    "type": "`$INTEGER`",
                    "short": "The DST offset in seconds"
                },
                {
                    "name": "dst_until",
                    "title": "Dst Until",
                    "type": "`$STRING`",
                    "short": "The datetime when DST ends",
                    "format": "date-time"
                },
                {
                    "name": "raw_offset",
                    "title": "Raw Offset",
                    "type": "`$INTEGER`",
                    "short": "The raw offset from UTC in seconds"
                },
                {
                    "name": "timezone",
                    "title": "Timezone",
                    "type": "`$STRING`",
                    "short": "The IANA timezone identifier"
                },
                {
                    "name": "unixtime",
                    "title": "Unixtime",
                    "type": "`$INTEGER`",
                    "short": "The current Unix timestamp"
                },
                {
                    "name": "utc_datetime",
                    "title": "Utc Datetime",
                    "type": "`$STRING`",
                    "short": "The current UTC datetime in ISO 8601 format",
                    "format": "date-time"
                },
                {
                    "name": "utc_offset",
                    "title": "Utc Offset",
                    "type": "`$STRING`",
                    "short": "The UTC offset in ±HH:MM format"
                },
                {
                    "name": "week_number",
                    "title": "Week Number",
                    "type": "`$INTEGER`",
                    "short": "The ISO week number of the year"
                }
            ],
            "name": "ipn",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/ip/{ipv4}",
                            "segments": [
                                {
                                    "lit": "ip"
                                },
                                {
                                    "var": "ipv4"
                                }
                            ],
                            "parts": [
                                "ip",
                                "{ipv4}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "ipv4",
                                        "orig": "ipv4",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "8.8.8.8"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "ipv4"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/ip",
                            "segments": [
                                {
                                    "lit": "ip"
                                }
                            ],
                            "parts": [
                                "ip"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "timezone": {
            "fields": [
                {
                    "name": "abbreviation",
                    "title": "Abbreviation",
                    "type": "`$STRING`",
                    "short": "The abbreviated name of the timezone"
                },
                {
                    "name": "client_ip",
                    "title": "Client Ip",
                    "type": "`$STRING`",
                    "short": "The IP address of the client"
                },
                {
                    "name": "datetime",
                    "title": "Datetime",
                    "type": "`$STRING`",
                    "short": "The current datetime in ISO 8601 format",
                    "format": "date-time"
                },
                {
                    "name": "day_of_week",
                    "title": "Day Of Week",
                    "type": "`$INTEGER`",
                    "short": "The day of the week (0-6, where 0 is Sunday)"
                },
                {
                    "name": "day_of_year",
                    "title": "Day Of Year",
                    "type": "`$INTEGER`",
                    "short": "The day of the year (1-365/366)"
                },
                {
                    "name": "dst",
                    "title": "Dst",
                    "type": "`$BOOLEAN`",
                    "short": "Whether daylight saving time is currently in effect"
                },
                {
                    "name": "dst_from",
                    "title": "Dst From",
                    "type": "`$STRING`",
                    "short": "The datetime when DST starts",
                    "format": "date-time"
                },
                {
                    "name": "dst_offset",
                    "title": "Dst Offset",
                    "type": "`$INTEGER`",
                    "short": "The DST offset in seconds"
                },
                {
                    "name": "dst_until",
                    "title": "Dst Until",
                    "type": "`$STRING`",
                    "short": "The datetime when DST ends",
                    "format": "date-time"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`"
                },
                {
                    "name": "raw_offset",
                    "title": "Raw Offset",
                    "type": "`$INTEGER`",
                    "short": "The raw offset from UTC in seconds"
                },
                {
                    "name": "timezone",
                    "title": "Timezone",
                    "type": "`$STRING`",
                    "short": "The IANA timezone identifier"
                },
                {
                    "name": "unixtime",
                    "title": "Unixtime",
                    "type": "`$INTEGER`",
                    "short": "The current Unix timestamp"
                },
                {
                    "name": "utc_datetime",
                    "title": "Utc Datetime",
                    "type": "`$STRING`",
                    "short": "The current UTC datetime in ISO 8601 format",
                    "format": "date-time"
                },
                {
                    "name": "utc_offset",
                    "title": "Utc Offset",
                    "type": "`$STRING`",
                    "short": "The UTC offset in ±HH:MM format"
                },
                {
                    "name": "week_number",
                    "title": "Week Number",
                    "type": "`$INTEGER`",
                    "short": "The ISO week number of the year"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "timezone",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/timezone",
                            "segments": [
                                {
                                    "lit": "timezone"
                                }
                            ],
                            "parts": [
                                "timezone"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "response": {
                                "alternatives": [
                                    {
                                        "kind": "raw",
                                        "media": "text/plain"
                                    }
                                ],
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/timezone/{area}/{location}",
                            "segments": [
                                {
                                    "lit": "timezone"
                                },
                                {
                                    "var": "area"
                                },
                                {
                                    "var": "location"
                                }
                            ],
                            "parts": [
                                "timezone",
                                "{area}",
                                "{location}"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "area",
                                        "orig": "area",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "America"
                                    },
                                    {
                                        "name": "location",
                                        "orig": "location",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "New_York"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "area",
                                    "location"
                                ]
                            },
                            "response": {
                                "alternatives": [
                                    {
                                        "kind": "raw",
                                        "media": "text/plain"
                                    }
                                ],
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/timezone/{area}",
                            "segments": [
                                {
                                    "lit": "timezone"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "timezone",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "area": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "area",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "Europe"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "response": {
                                "alternatives": [
                                    {
                                        "kind": "raw",
                                        "media": "text/plain"
                                    }
                                ],
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        }
    };
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map