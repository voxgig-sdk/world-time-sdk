<?php
declare(strict_types=1);

// WorldTime SDK configuration

class WorldTimeConfig
{
    /** @var array<string,mixed>|null */
    private static ?array $shared_config = null;

    /**
     * Return the process-wide config, built once on first use. The SDK reads
     * the config on every request and never writes to it, so one instance is
     * shared by every client rather than rebuilt per client.
     *
     * PHP arrays are copy-on-write, so callers that do mutate the result get
     * their own copy and cannot disturb the shared one.
     */
    public static function shared_config(): array
    {
        if (self::$shared_config === null) {
            self::$shared_config = self::make_config();
        }
        return self::$shared_config;
    }

    /**
     * Build a fresh, fully materialised config array. Every call rebuilds the
     * whole structure, so prefer shared_config unless you need a private copy.
     */
    public static function make_config(): array
    {
        return [
            "main" => [
                "name" => "WorldTime",
                "slug" => "world-time",
                "version" => "0.0.1",
                "target" => "php",
            ],
            "feature" => [
                "ratelimit" => [
          'options' => [
            'active' => false,
            'burst' => 5,
            'rate' => 5,
          ],
          'optspec' => [
            'now' => '`$FUNCTION`',
            'sleep' => '`$FUNCTION`',
          ],
          'strict' => false,
          'transport' => 'wrap',
        ],
                "retry" => [
          'options' => [
            'active' => false,
            'factor' => 2,
            'maxDelay' => 2000,
            'minDelay' => 50,
            'retries' => 2,
            'statuses' => [
              408,
              425,
              429,
              500,
              502,
              503,
              504,
            ],
          ],
          'optspec' => [
            'jitter' => '`$BOOLEAN`',
            'sleep' => '`$FUNCTION`',
          ],
          'strict' => false,
          'transport' => 'wrap',
        ],
                "test" => [
          'options' => [
            'active' => false,
          ],
          'optspec' => [
            'entity' => '`$MAP`',
            'net' => '`$MAP`',
          ],
          'strict' => false,
          'transport' => 'base',
        ],
                "timeout" => [
          'options' => [
            'active' => false,
            'ms' => 30000,
          ],
          'optspec' => [
            'clearTimer' => '`$FUNCTION`',
            'now' => '`$FUNCTION`',
            'setTimer' => '`$FUNCTION`',
          ],
          'strict' => false,
          'transport' => 'wrap',
        ],
            ],
            "options" => [
                "base" => "https://worldtimeapi.org/api",
                "headers" => [
          'content-type' => 'application/json',
        ],
                "entity" => [
                    "ipn" => [],
                    "timezone" => [],
                ],
            ],
            "entity" => [
        'ipn' => [
          'fields' => [
            [
              'name' => 'abbreviation',
              'title' => 'Abbreviation',
              'type' => '`$STRING`',
              'short' => 'The abbreviated name of the timezone',
            ],
            [
              'name' => 'client_ip',
              'title' => 'Client Ip',
              'type' => '`$STRING`',
              'short' => 'The IP address of the client',
            ],
            [
              'name' => 'datetime',
              'title' => 'Datetime',
              'type' => '`$STRING`',
              'short' => 'The current datetime in ISO 8601 format',
              'format' => 'date-time',
            ],
            [
              'name' => 'day_of_week',
              'title' => 'Day Of Week',
              'type' => '`$INTEGER`',
              'short' => 'The day of the week (0-6, where 0 is Sunday)',
            ],
            [
              'name' => 'day_of_year',
              'title' => 'Day Of Year',
              'type' => '`$INTEGER`',
              'short' => 'The day of the year (1-365/366)',
            ],
            [
              'name' => 'dst',
              'title' => 'Dst',
              'type' => '`$BOOLEAN`',
              'short' => 'Whether daylight saving time is currently in effect',
            ],
            [
              'name' => 'dst_from',
              'title' => 'Dst From',
              'type' => '`$STRING`',
              'short' => 'The datetime when DST starts',
              'format' => 'date-time',
            ],
            [
              'name' => 'dst_offset',
              'title' => 'Dst Offset',
              'type' => '`$INTEGER`',
              'short' => 'The DST offset in seconds',
            ],
            [
              'name' => 'dst_until',
              'title' => 'Dst Until',
              'type' => '`$STRING`',
              'short' => 'The datetime when DST ends',
              'format' => 'date-time',
            ],
            [
              'name' => 'raw_offset',
              'title' => 'Raw Offset',
              'type' => '`$INTEGER`',
              'short' => 'The raw offset from UTC in seconds',
            ],
            [
              'name' => 'timezone',
              'title' => 'Timezone',
              'type' => '`$STRING`',
              'short' => 'The IANA timezone identifier',
            ],
            [
              'name' => 'unixtime',
              'title' => 'Unixtime',
              'type' => '`$INTEGER`',
              'short' => 'The current Unix timestamp',
            ],
            [
              'name' => 'utc_datetime',
              'title' => 'Utc Datetime',
              'type' => '`$STRING`',
              'short' => 'The current UTC datetime in ISO 8601 format',
              'format' => 'date-time',
            ],
            [
              'name' => 'utc_offset',
              'title' => 'Utc Offset',
              'type' => '`$STRING`',
              'short' => 'The UTC offset in ±HH:MM format',
            ],
            [
              'name' => 'week_number',
              'title' => 'Week Number',
              'type' => '`$INTEGER`',
              'short' => 'The ISO week number of the year',
            ],
          ],
          'name' => 'ipn',
          'op' => [
            'load' => [
              'input' => 'data',
              'name' => 'load',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/ip/{ipv4}',
                  'segments' => [
                    [
                      'lit' => 'ip',
                    ],
                    [
                      'var' => 'ipv4',
                    ],
                  ],
                  'parts' => [
                    'ip',
                    '{ipv4}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'ipv4',
                        'orig' => 'ipv4',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                        'example' => '8.8.8.8',
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'ipv4',
                    ],
                  ],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/ip',
                  'segments' => [
                    [
                      'lit' => 'ip',
                    ],
                  ],
                  'parts' => [
                    'ip',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [],
                  'select' => [],
                  'response' => [
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
        'timezone' => [
          'fields' => [
            [
              'name' => 'abbreviation',
              'title' => 'Abbreviation',
              'type' => '`$STRING`',
              'short' => 'The abbreviated name of the timezone',
            ],
            [
              'name' => 'client_ip',
              'title' => 'Client Ip',
              'type' => '`$STRING`',
              'short' => 'The IP address of the client',
            ],
            [
              'name' => 'datetime',
              'title' => 'Datetime',
              'type' => '`$STRING`',
              'short' => 'The current datetime in ISO 8601 format',
              'format' => 'date-time',
            ],
            [
              'name' => 'day_of_week',
              'title' => 'Day Of Week',
              'type' => '`$INTEGER`',
              'short' => 'The day of the week (0-6, where 0 is Sunday)',
            ],
            [
              'name' => 'day_of_year',
              'title' => 'Day Of Year',
              'type' => '`$INTEGER`',
              'short' => 'The day of the year (1-365/366)',
            ],
            [
              'name' => 'dst',
              'title' => 'Dst',
              'type' => '`$BOOLEAN`',
              'short' => 'Whether daylight saving time is currently in effect',
            ],
            [
              'name' => 'dst_from',
              'title' => 'Dst From',
              'type' => '`$STRING`',
              'short' => 'The datetime when DST starts',
              'format' => 'date-time',
            ],
            [
              'name' => 'dst_offset',
              'title' => 'Dst Offset',
              'type' => '`$INTEGER`',
              'short' => 'The DST offset in seconds',
            ],
            [
              'name' => 'dst_until',
              'title' => 'Dst Until',
              'type' => '`$STRING`',
              'short' => 'The datetime when DST ends',
              'format' => 'date-time',
            ],
            [
              'name' => 'id',
              'title' => 'Id',
              'type' => '`$STRING`',
            ],
            [
              'name' => 'raw_offset',
              'title' => 'Raw Offset',
              'type' => '`$INTEGER`',
              'short' => 'The raw offset from UTC in seconds',
            ],
            [
              'name' => 'timezone',
              'title' => 'Timezone',
              'type' => '`$STRING`',
              'short' => 'The IANA timezone identifier',
            ],
            [
              'name' => 'unixtime',
              'title' => 'Unixtime',
              'type' => '`$INTEGER`',
              'short' => 'The current Unix timestamp',
            ],
            [
              'name' => 'utc_datetime',
              'title' => 'Utc Datetime',
              'type' => '`$STRING`',
              'short' => 'The current UTC datetime in ISO 8601 format',
              'format' => 'date-time',
            ],
            [
              'name' => 'utc_offset',
              'title' => 'Utc Offset',
              'type' => '`$STRING`',
              'short' => 'The UTC offset in ±HH:MM format',
            ],
            [
              'name' => 'week_number',
              'title' => 'Week Number',
              'type' => '`$INTEGER`',
              'short' => 'The ISO week number of the year',
            ],
          ],
          'id' => [
            'field' => 'id',
            'name' => 'id',
          ],
          'name' => 'timezone',
          'op' => [
            'list' => [
              'input' => 'data',
              'name' => 'list',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/timezone',
                  'segments' => [
                    [
                      'lit' => 'timezone',
                    ],
                  ],
                  'parts' => [
                    'timezone',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [],
                  'select' => [],
                  'response' => [
                    'alternatives' => [
                      [
                        'kind' => 'raw',
                        'media' => 'text/plain',
                      ],
                    ],
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
            'load' => [
              'input' => 'data',
              'name' => 'load',
              'points' => [
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/timezone/{area}/{location}',
                  'segments' => [
                    [
                      'lit' => 'timezone',
                    ],
                    [
                      'var' => 'area',
                    ],
                    [
                      'var' => 'location',
                    ],
                  ],
                  'parts' => [
                    'timezone',
                    '{area}',
                    '{location}',
                  ],
                  'rename' => [],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'area',
                        'orig' => 'area',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                        'example' => 'America',
                      ],
                      [
                        'name' => 'location',
                        'orig' => 'location',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                        'example' => 'New_York',
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'area',
                      'location',
                    ],
                  ],
                  'response' => [
                    'alternatives' => [
                      [
                        'kind' => 'raw',
                        'media' => 'text/plain',
                      ],
                    ],
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
                [
                  'kind' => 'http',
                  'method' => 'GET',
                  'orig' => '/timezone/{area}',
                  'segments' => [
                    [
                      'lit' => 'timezone',
                    ],
                    [
                      'var' => 'id',
                    ],
                  ],
                  'parts' => [
                    'timezone',
                    '{id}',
                  ],
                  'rename' => [
                    'param' => [
                      'area' => 'id',
                    ],
                  ],
                  'transform' => [
                    'req' => '`reqdata`',
                    'res' => '`body`',
                  ],
                  'args' => [
                    'params' => [
                      [
                        'name' => 'id',
                        'orig' => 'area',
                        'type' => '`$STRING`',
                        'kind' => 'param',
                        'reqd' => true,
                        'example' => 'Europe',
                      ],
                    ],
                  ],
                  'select' => [
                    'exist' => [
                      'id',
                    ],
                  ],
                  'response' => [
                    'alternatives' => [
                      [
                        'kind' => 'raw',
                        'media' => 'text/plain',
                      ],
                    ],
                    'kind' => 'json',
                    'media' => 'application/json',
                  ],
                ],
              ],
            ],
          ],
          'relations' => [
            'ancestors' => [],
          ],
        ],
      ],
        ];
    }


    public static function make_feature(string $name)
    {
        require_once __DIR__ . '/features.php';
        return WorldTimeFeatures::make_feature($name);
    }
}
