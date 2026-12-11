import test from 'ava'
import * as sinon from 'sinon'
import litecanvas from '../src/index.js'
import { defaultPalette } from '../src/palette.js'

test.beforeEach((t) => {
    const local = litecanvas({ global: false })
    const context = local.ctx()

    t.context = { local, context, fillText: sinon.spy(context, 'fillText') }
})

test.afterEach.always((t) => {
    t.context.local.quit()
})

test('draws text with the default font and palette color', (t) => {
    const { local, context, fillText } = t.context

    local.text(10, 20, 'Hello')

    t.deepEqual(fillText.args, [['Hello', 10, 20]])
    t.is(context.font, 'normal 20px sans-serif')
    t.is(context.fillStyle, defaultPalette[3])
})

test('draws multiline text with the configured font and line gap', (t) => {
    const { local, context, fillText } = t.context

    local.textfont('monospace')
    local.textsize(12)
    local.textgap(1.5)
    local.text(10, 20, 'First\nSecond\nThird', '#345678', 'italic')

    t.deepEqual(fillText.args, [
        ['First', 10, 20],
        ['Second', 10, 38],
        ['Third', 10, 56],
    ])
    t.is(context.font, 'italic 12px monospace')
    t.is(context.fillStyle, '#345678')
})

test('changes horizontal alignment and baseline independently', (t) => {
    const { local, context } = t.context

    local.textalign('right', 'top')
    local.textalign(null, 'middle')

    t.is(context.textAlign, 'right')
    t.is(context.textBaseline, 'middle')

    local.textalign('center')

    t.is(context.textAlign, 'center')
    t.is(context.textBaseline, 'middle')
})
