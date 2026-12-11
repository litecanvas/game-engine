import test from 'ava'
import * as sinon from 'sinon'
import litecanvas from '../src/index.js'

test.beforeEach((t) => {
    const local = litecanvas({ global: false })
    const context = local.ctx()

    t.context = {
        local,
        context,
        setLineDash: sinon.spy(context, 'setLineDash'),
    }
})

test.afterEach.always((t) => {
    t.context.local.quit()
})

test('linewidth() sets integer lineWidth on the canvas context and rejects negative values', (t) => {
    const { local, context } = t.context

    local.linewidth(3.8)
    t.is(context.lineWidth, 3)

    local.linewidth(0)
    t.is(context.lineWidth, 0)

    t.throws(() => local.linewidth(-1))
})

test('linedash() sets the dash segments and offset', (t) => {
    const { local, context, setLineDash } = t.context

    local.linedash([4, 2], 1.5)
    t.deepEqual(setLineDash.args, [[[4, 2]]])
    t.is(context.lineDashOffset, 1.5)

    local.linedash([8, 4])
    t.is(context.lineDashOffset, 0)

    t.throws(() => local.linedash([]))
})
