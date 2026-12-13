import test from 'ava'
import * as sinon from 'sinon'
import litecanvas from '../src/index.js'
import { defaultPalette } from '../src/palette.js'

test.beforeEach((t) => {
    const local = litecanvas({ global: false })
    const context = local.ctx()

    t.context = {
        local,
        context,
        save: sinon.spy(context, 'save'),
        restore: sinon.spy(context, 'restore'),
        translate: sinon.spy(context, 'translate'),
        scale: sinon.spy(context, 'scale'),
        rotate: sinon.spy(context, 'rotate'),
        fill: sinon.spy(context, 'fill'),
        stroke: sinon.spy(context, 'stroke'),
    }
})

test.afterEach.always((t) => {
    t.context.local.quit()
})

test('push and pop save/restore state and apply transforms', (t) => {
    const { local, save, restore, translate, rotate, scale } = t.context

    local.push(10, 20, 0.5, 2, 3)
    local.pop()

    t.true(save.calledOnce)
    t.true(restore.calledOnce)
    t.deepEqual(translate.args, [[10, 20]])
    t.deepEqual(rotate.args, [[0.5]])
    t.deepEqual(scale.args, [[2, 3]])
})

test('push uses default transform values when omitted', (t) => {
    const { local, translate, rotate, scale } = t.context

    local.push(15)

    t.deepEqual(translate.args, [[15, 15]])
    t.deepEqual(rotate.args, [[0]])
    t.deepEqual(scale.args, [[1, 1]])
})

test('scale reuses x when y is omitted', (t) => {
    const { local, scale } = t.context

    local.scale(2.5)

    t.deepEqual(scale.args, [[2.5, 2.5]])
})

test('alpha clamps opacity between 0 and 1', (t) => {
    const { local, context } = t.context

    local.alpha(0.4)
    t.is(context.globalAlpha, 0.4)

    local.alpha(-1)
    t.is(context.globalAlpha, 0)

    local.alpha(2)
    t.is(context.globalAlpha, 1)
})

test('fill and stroke apply palette colors and CSS strings', (t) => {
    const { local, context, fill, stroke } = t.context

    local.fill(1)
    t.is(context.fillStyle, defaultPalette[1])
    t.true(fill.calledOnce)

    local.stroke('#123456')
    t.is(context.strokeStyle, '#123456')
    t.true(stroke.calledOnce)
})
