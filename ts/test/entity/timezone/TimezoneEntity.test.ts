

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { WorldTimeSDK, BaseFeature, config, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


loadEnvLocal(__dirname + '/../../../.env.local')


describe('TimezoneEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when WORLD_TIME_TEST_LIVE=TRUE.
  afterEach(liveDelay('WORLD_TIME_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = WorldTimeSDK.test()
    const ent = testsdk.Timezone()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('timezone hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of WorldTimeSDK.test(offline).Timezone().stream('list')) { }
    }, /offline/)

    for await (const _item of WorldTimeSDK.test(offline).Timezone()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = WorldTimeSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } })
      await assert.rejects(async () => {
        for await (const _item of denied.Timezone().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of WorldTimeSDK.test().Timezone().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = new WorldTimeSDK({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.Timezone().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.Timezone().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = WorldTimeSDK.test(undefined, { feature: { validate: { active: true } } })
    await assert.rejects(client.Timezone().list({"abbreviation":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.WORLD_TIME_TEST_LIVE
    for (const op of ['list', 'load']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'timezone.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"abbreviation":{"a":true,"h":"Abbreviation","n":"abbreviation","r":false,"sh":"The abbreviated name of the timezone","t":"`$STRING`","key$":"abbreviation","index$":0},"client_ip":{"a":true,"h":"Client Ip","n":"client_ip","r":false,"sh":"The IP address of the client","t":"`$STRING`","key$":"client_ip","index$":1},"datetime":{"a":true,"fo":"date-time","h":"Datetime","n":"datetime","r":false,"sh":"The current datetime in ISO 8601 format","t":"`$STRING`","key$":"datetime","index$":2},"day_of_week":{"a":true,"h":"Day Of Week","n":"day_of_week","r":false,"sh":"The day of the week (0-6, where 0 is Sunday)","t":"`$INTEGER`","key$":"day_of_week","index$":3},"day_of_year":{"a":true,"h":"Day Of Year","n":"day_of_year","r":false,"sh":"The day of the year (1-365/366)","t":"`$INTEGER`","key$":"day_of_year","index$":4},"dst":{"a":true,"h":"Dst","n":"dst","r":false,"sh":"Whether daylight saving time is currently in effect","t":"`$BOOLEAN`","key$":"dst","index$":5},"dst_from":{"a":true,"fo":"date-time","h":"Dst From","n":"dst_from","r":false,"sh":"The datetime when DST starts","t":"`$STRING`","key$":"dst_from","index$":6},"dst_offset":{"a":true,"h":"Dst Offset","n":"dst_offset","r":false,"sh":"The DST offset in seconds","t":"`$INTEGER`","key$":"dst_offset","index$":7},"dst_until":{"a":true,"fo":"date-time","h":"Dst Until","n":"dst_until","r":false,"sh":"The datetime when DST ends","t":"`$STRING`","key$":"dst_until","index$":8},"id":{"a":true,"h":"Id","n":"id","r":false,"t":"`$STRING`","key$":"id","index$":9},"raw_offset":{"a":true,"h":"Raw Offset","n":"raw_offset","r":false,"sh":"The raw offset from UTC in seconds","t":"`$INTEGER`","key$":"raw_offset","index$":10},"timezone":{"a":true,"h":"Timezone","n":"timezone","r":false,"sh":"The IANA timezone identifier","t":"`$STRING`","key$":"timezone","index$":11},"unixtime":{"a":true,"h":"Unixtime","n":"unixtime","r":false,"sh":"The current Unix timestamp","t":"`$INTEGER`","key$":"unixtime","index$":12},"utc_datetime":{"a":true,"fo":"date-time","h":"Utc Datetime","n":"utc_datetime","r":false,"sh":"The current UTC datetime in ISO 8601 format","t":"`$STRING`","key$":"utc_datetime","index$":13},"utc_offset":{"a":true,"h":"Utc Offset","n":"utc_offset","r":false,"sh":"The UTC offset in ±HH:MM format","t":"`$STRING`","key$":"utc_offset","index$":14},"week_number":{"a":true,"h":"Week Number","n":"week_number","r":false,"sh":"The ISO week number of the year","t":"`$INTEGER`","key$":"week_number","index$":15}},"id":{"field":"id","name":"id"},"name":"timezone","op":{"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /timezone","source":"openapi3","version":2},"g":{},"k":"http","m":"GET","o":"/timezone","q":{},"r":{},"rs":{"alternatives":[{"kind":"raw","media":"text/plain"}],"kind":"json","media":"application/json"},"s":[{"lit":"timezone"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /timezone/{area}/{location}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"America","k":"param","n":"area","or":"area","r":true,"t":"`$STRING`","index$":0},{"a":true,"ex":"New_York","k":"param","n":"location","or":"location","r":true,"t":"`$STRING`","index$":1}]},"k":"http","m":"GET","o":"/timezone/{area}/{location}","q":{"exist":["area","location"]},"r":{},"rs":{"alternatives":[{"kind":"raw","media":"text/plain"}],"kind":"json","media":"application/json"},"s":[{"lit":"timezone"},{"var":"area"},{"var":"location"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0},{"a":true,"co":{"id":"GET /timezone/{area}","source":"openapi3","version":2},"g":{"params":[{"a":true,"ex":"Europe","k":"param","n":"id","or":"area","r":true,"t":"`$STRING`","index$":0}]},"k":"http","m":"GET","o":"/timezone/{area}","q":{"exist":["id"]},"r":{"param":{"area":"id"}},"rs":{"alternatives":[{"kind":"raw","media":"text/plain"}],"kind":"json","media":"application/json"},"s":[{"lit":"timezone"},{"var":"id"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":1}],"key$":"load"}},"relations":{"ancestors":[]},"key$":"timezone","name__orig":"timezone","Name":"Timezone","name_":"timezone","name-":"timezone","NAME":"TIMEZONE","index$":1}, {"active":true,"entity":"timezone","key$":"BasicTimezoneFlow","kind":"basic","name":"BasicTimezoneFlow","param":{},"step":[{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"timezone_ref01"}}],"index$":0},{"a":true,"d":{},"i":{"ref":"timezone_ref01","srcdatavar":"timezone_ref01_data","suffix":"_dt0"},"m":{"id":"timezone01"},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-timezone_ref01"}}],"index$":1}]}, 'Timezone', {"GET /timezone":{"protocol":"http","parameters":[]},"GET /timezone/{area}/{location}":{"protocol":"http","parameters":[{"name":"area","in":"path","required":true,"description":"The timezone area (e.g., Europe, America, Asia)","schema":{"type":"string"},"example":"America","index$":0},{"name":"location","in":"path","required":true,"description":"The timezone location (e.g., New_York, Los_Angeles, London)","schema":{"type":"string"},"example":"New_York","index$":1}]},"GET /timezone/{area}":{"protocol":"http","parameters":[{"name":"area","in":"path","required":true,"description":"The timezone area (e.g., Europe, America, Asia, Africa, Pacific, etc.)","schema":{"type":"string"},"example":"Europe","index$":0}]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let timezone_ref01_data = Object.values(setup.data.existing.timezone)[0] as any

    // LIST
    const timezone_ref01_ent = client.Timezone()
    const timezone_ref01_match: any = {}

    const timezone_ref01_list = (await timezone_ref01_ent.list(timezone_ref01_match)).map((e: any) => e.data())


    // LOAD
    const timezone_ref01_match_dt0: any = {}
    timezone_ref01_match_dt0.id = timezone_ref01_data.id
    const timezone_ref01_data_dt0 = (await timezone_ref01_ent.load(timezone_ref01_match_dt0)).data()
    assert(timezone_ref01_data_dt0.id === timezone_ref01_data.id)


  })
})



// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true

function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/timezone/TimezoneTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = WorldTimeSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['timezone01','timezone02','timezone03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'WORLD_TIME_TEST_TIMEZONE_ENTID': idmap,
    'WORLD_TIME_TEST_LIVE': 'FALSE',
    'WORLD_TIME_TEST_EXPLAIN': 'FALSE',
  })

  idmap = env['WORLD_TIME_TEST_TIMEZONE_ENTID']

  const live = 'TRUE' === env.WORLD_TIME_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['WORLD_TIME_TEST_TIMEZONE_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new WorldTimeSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
      {
      },
      // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
      // last entry is undefined, and basicSetup is normally called with no
      // argument at all - so a bare 'extra' silently discarded the apikey
      // and server values above and handed the SDK undefined. Harmless
      // while there was nothing in that object; not harmless now.
      extra || {},
      { system: { fetch: transport.fetch } }
    ]))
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
  }

  return setup
}
  
