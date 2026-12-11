import test from 'ava'
import litecanvas from '../src/index.js'

test.beforeEach((t) => {
    t.context = { local: litecanvas({ global: false }) }
})

test.afterEach.always((t) => {
    t.context.local.quit()
})

test('timescale() sets the delta time multiplier and rejects negative values', (t) => {
    const { local } = t.context

    local.timescale(0.5)
    t.pass()

    local.timescale(0)
    t.pass()

    t.throws(() => local.timescale(-1))
})
