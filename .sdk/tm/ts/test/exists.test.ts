
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { WorldTimeSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = WorldTimeSDK.test()
    equal(testsdk instanceof WorldTimeSDK, true,
      'WorldTimeSDK.test() must return a client synchronously')
  })

})
