import test from 'ava'
import * as sinon from 'sinon'
import litecanvas from '../src/index.js'

test.beforeEach((t) => {
    const local = litecanvas({ global: false })
    const context = local.ctx()

    t.context = {
        local,
        context,
        save: sinon.spy(context, 'save'),
        restore: sinon.spy(context, 'restore'),
        translate: sinon.spy(context, 'translate'),
        rotate: sinon.spy(context, 'rotate'),
        scale: sinon.spy(context, 'scale'),
    }
})

test.afterEach.always((t) => {
    t.context.local.quit()
})

test('push() saves state and applies translate, rotate, and scale', (t) => {
    const { local, save, restore, translate, rotate, scale } = t.context

    local.push(10, 20, Math.PI, 2, 3)
    t.true(save.calledOnce)
    t.deepEqual(translate.args, [[10, 20]])
    t.deepEqual(rotate.args, [[Math.PI]])
    t.deepEqual(scale.args, [[2, 3]])

    local.pop()
    t.true(restore.calledOnce)
})

test('push() uses default arguments when omitted', (t) => {
    const { local, translate, rotate, scale } = t.context

    local.push(15)
    t.deepEqual(translate.args, [[15, 15]])
    t.deepEqual(rotate.args, [[0]])
    t.deepEqual(scale.args, [[1, 1]])
})

test('translate() truncates coordinates to integers', (t) => {
    const { local, translate } = t.context

    local.translate(12.9, -4.7)
    t.deepEqual(translate.args, [[12, -4]])
})

test('scale() defaults vertical scale to horizontal scale', (t) => {
    const { local, scale } = t.context

    local.scale(2.5)
    local.scale(2, 4)
    t.deepEqual(scale.args, [
        [2.5, 2.5],
        [2, 4],
    ])
})

test('alpha() clamps globalAlpha between 0 and 1', (t) => {
    const { local, context } = t.context

    local.alpha(0.5)
    t.is(context.globalAlpha, 0.5)

    local.alpha(-1)
    t.is(context.globalAlpha, 0)

    local.alpha(2)
    t.is(context.globalAlpha, 1)
})
