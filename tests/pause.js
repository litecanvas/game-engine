import test from 'ava'
import * as sinon from 'sinon'
import litecanvas from '../src/index.js'

test.beforeEach((t) => {
    t.context = { local: litecanvas({ global: false }) }
})

test.afterEach.always((t) => {
    t.context.local.quit()
})

test('pause() and resume() toggle ispaused() and emit events once per transition', async (t) => {
    const { local } = t.context
    const onPaused = sinon.spy()
    const onResumed = sinon.spy()

    local.listen('paused', onPaused)
    local.listen('resumed', onResumed)

    await new Promise((resolve) => {
        let ran = false
        local.listen('update', () => {
            if (ran) return
            ran = true

            t.falsy(local.ispaused())

            local.pause()
            local.pause()
            t.true(local.ispaused())
            t.true(onPaused.calledOnce)

            local.resume()
            local.resume()
            t.falsy(local.ispaused())
            t.true(onResumed.calledOnce)

            resolve()
        })
    })
})
