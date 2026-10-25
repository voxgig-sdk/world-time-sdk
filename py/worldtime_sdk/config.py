# WorldTime SDK configuration


# The sekreto plugin DEFINITIONS the model selected per feature, imported
# above by name from the modules the catalogue's active `plugin.def`
# entries declare. Handed to each feature (secrets builds its Sekreto
# with them): a provider kind not listed here is unknown to that SDK.
FEATURE_PLUGINS = {
}


_shared_config = None


def shared_config():
    """Return the process-wide config, built once on first use.

    The SDK reads the config on every request and never writes to it, so one
    instance is shared by every client rather than rebuilt per client.

    The returned dict is shared: treat it as read-only. Callers that need to
    mutate should use make_config, which always returns a fresh copy.
    """
    global _shared_config
    if _shared_config is None:
        _shared_config = make_config()
    return _shared_config


def make_config():
    """Build a fresh, fully materialised config dict.

    Every call rebuilds the whole structure, so prefer shared_config unless
    you need a private copy you intend to mutate.
    """
    return {
        "main": {
            "name": "WorldTime",
            "slug": "world-time",
            "version": "0.0.1",
            "target": "py",
        },
        "feature": {
            "ratelimit": {
        "options": {
          "active": False,
          "burst": 5,
          "rate": 5,
        },
        "optspec": {
          "now": "`$FUNCTION`",
          "sleep": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "wrap",
      },
            "retry": {
        "options": {
          "active": False,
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
            504,
          ],
        },
        "optspec": {
          "jitter": "`$BOOLEAN`",
          "sleep": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "wrap",
      },
            "test": {
        "options": {
          "active": False,
        },
        "optspec": {
          "entity": "`$MAP`",
          "net": "`$MAP`",
        },
        "strict": False,
        "transport": "base",
      },
            "timeout": {
        "options": {
          "active": False,
          "ms": 30000,
        },
        "optspec": {
          "clearTimer": "`$FUNCTION`",
          "now": "`$FUNCTION`",
          "setTimer": "`$FUNCTION`",
        },
        "strict": False,
        "transport": "wrap",
      },
        },
        "options": {
            "base": "https://worldtimeapi.org/api",
            "headers": {
        "content-type": "application/json",
      },
            "entity": {
                "ipn": {},
                "timezone": {},
            },
        },
        "entity": {
      "ipn": {
        "fields": [
          {
            "name": "abbreviation",
            "title": "Abbreviation",
            "type": "`$STRING`",
            "short": "The abbreviated name of the timezone",
          },
          {
            "name": "client_ip",
            "title": "Client Ip",
            "type": "`$STRING`",
            "short": "The IP address of the client",
          },
          {
            "name": "datetime",
            "title": "Datetime",
            "type": "`$STRING`",
            "short": "The current datetime in ISO 8601 format",
            "format": "date-time",
          },
          {
            "name": "day_of_week",
            "title": "Day Of Week",
            "type": "`$INTEGER`",
            "short": "The day of the week (0-6, where 0 is Sunday)",
          },
          {
            "name": "day_of_year",
            "title": "Day Of Year",
            "type": "`$INTEGER`",
            "short": "The day of the year (1-365/366)",
          },
          {
            "name": "dst",
            "title": "Dst",
            "type": "`$BOOLEAN`",
            "short": "Whether daylight saving time is currently in effect",
          },
          {
            "name": "dst_from",
            "title": "Dst From",
            "type": "`$STRING`",
            "short": "The datetime when DST starts",
            "format": "date-time",
          },
          {
            "name": "dst_offset",
            "title": "Dst Offset",
            "type": "`$INTEGER`",
            "short": "The DST offset in seconds",
          },
          {
            "name": "dst_until",
            "title": "Dst Until",
            "type": "`$STRING`",
            "short": "The datetime when DST ends",
            "format": "date-time",
          },
          {
            "name": "raw_offset",
            "title": "Raw Offset",
            "type": "`$INTEGER`",
            "short": "The raw offset from UTC in seconds",
          },
          {
            "name": "timezone",
            "title": "Timezone",
            "type": "`$STRING`",
            "short": "The IANA timezone identifier",
          },
          {
            "name": "unixtime",
            "title": "Unixtime",
            "type": "`$INTEGER`",
            "short": "The current Unix timestamp",
          },
          {
            "name": "utc_datetime",
            "title": "Utc Datetime",
            "type": "`$STRING`",
            "short": "The current UTC datetime in ISO 8601 format",
            "format": "date-time",
          },
          {
            "name": "utc_offset",
            "title": "Utc Offset",
            "type": "`$STRING`",
            "short": "The UTC offset in ±HH:MM format",
          },
          {
            "name": "week_number",
            "title": "Week Number",
            "type": "`$INTEGER`",
            "short": "The ISO week number of the year",
          },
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
                    "lit": "ip",
                  },
                  {
                    "var": "ipv4",
                  },
                ],
                "parts": [
                  "ip",
                  "{ipv4}",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "params": [
                    {
                      "name": "ipv4",
                      "orig": "ipv4",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                      "example": "8.8.8.8",
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "ipv4",
                  ],
                },
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
              {
                "kind": "http",
                "method": "GET",
                "orig": "/ip",
                "segments": [
                  {
                    "lit": "ip",
                  },
                ],
                "parts": [
                  "ip",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {},
                "select": {},
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "timezone": {
        "fields": [
          {
            "name": "abbreviation",
            "title": "Abbreviation",
            "type": "`$STRING`",
            "short": "The abbreviated name of the timezone",
          },
          {
            "name": "client_ip",
            "title": "Client Ip",
            "type": "`$STRING`",
            "short": "The IP address of the client",
          },
          {
            "name": "datetime",
            "title": "Datetime",
            "type": "`$STRING`",
            "short": "The current datetime in ISO 8601 format",
            "format": "date-time",
          },
          {
            "name": "day_of_week",
            "title": "Day Of Week",
            "type": "`$INTEGER`",
            "short": "The day of the week (0-6, where 0 is Sunday)",
          },
          {
            "name": "day_of_year",
            "title": "Day Of Year",
            "type": "`$INTEGER`",
            "short": "The day of the year (1-365/366)",
          },
          {
            "name": "dst",
            "title": "Dst",
            "type": "`$BOOLEAN`",
            "short": "Whether daylight saving time is currently in effect",
          },
          {
            "name": "dst_from",
            "title": "Dst From",
            "type": "`$STRING`",
            "short": "The datetime when DST starts",
            "format": "date-time",
          },
          {
            "name": "dst_offset",
            "title": "Dst Offset",
            "type": "`$INTEGER`",
            "short": "The DST offset in seconds",
          },
          {
            "name": "dst_until",
            "title": "Dst Until",
            "type": "`$STRING`",
            "short": "The datetime when DST ends",
            "format": "date-time",
          },
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
          },
          {
            "name": "raw_offset",
            "title": "Raw Offset",
            "type": "`$INTEGER`",
            "short": "The raw offset from UTC in seconds",
          },
          {
            "name": "timezone",
            "title": "Timezone",
            "type": "`$STRING`",
            "short": "The IANA timezone identifier",
          },
          {
            "name": "unixtime",
            "title": "Unixtime",
            "type": "`$INTEGER`",
            "short": "The current Unix timestamp",
          },
          {
            "name": "utc_datetime",
            "title": "Utc Datetime",
            "type": "`$STRING`",
            "short": "The current UTC datetime in ISO 8601 format",
            "format": "date-time",
          },
          {
            "name": "utc_offset",
            "title": "Utc Offset",
            "type": "`$STRING`",
            "short": "The UTC offset in ±HH:MM format",
          },
          {
            "name": "week_number",
            "title": "Week Number",
            "type": "`$INTEGER`",
            "short": "The ISO week number of the year",
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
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
                    "lit": "timezone",
                  },
                ],
                "parts": [
                  "timezone",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {},
                "select": {},
                "response": {
                  "alternatives": [
                    {
                      "kind": "raw",
                      "media": "text/plain",
                    },
                  ],
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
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
                    "lit": "timezone",
                  },
                  {
                    "var": "area",
                  },
                  {
                    "var": "location",
                  },
                ],
                "parts": [
                  "timezone",
                  "{area}",
                  "{location}",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "params": [
                    {
                      "name": "area",
                      "orig": "area",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                      "example": "America",
                    },
                    {
                      "name": "location",
                      "orig": "location",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                      "example": "New_York",
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "area",
                    "location",
                  ],
                },
                "response": {
                  "alternatives": [
                    {
                      "kind": "raw",
                      "media": "text/plain",
                    },
                  ],
                  "kind": "json",
                  "media": "application/json",
                },
              },
              {
                "kind": "http",
                "method": "GET",
                "orig": "/timezone/{area}",
                "segments": [
                  {
                    "lit": "timezone",
                  },
                  {
                    "var": "id",
                  },
                ],
                "parts": [
                  "timezone",
                  "{id}",
                ],
                "rename": {
                  "param": {
                    "area": "id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "params": [
                    {
                      "name": "id",
                      "orig": "area",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                      "example": "Europe",
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "id",
                  ],
                },
                "response": {
                  "alternatives": [
                    {
                      "kind": "raw",
                      "media": "text/plain",
                    },
                  ],
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
    },
    }
