import test from 'ava'
import litecanvas from '../src/index.js'
import { defaultPalette as colors } from '../src/palette.js'
import * as sinon from 'sinon'

let /** @type {LitecanvasInstance} */
    local,
    /** @type {sinon.SinonSpiedInstance<CanvasRenderingContext2D>} */
    contextSpy

test.before(() => {
    sinon.stub(console) // silent console

    local = litecanvas({
        global: false,
    })

    contextSpy = sinon.spy(local.ctx())
})

test.after(() => {
    local.quit()
})

test.serial('rect and rectfill draw expected paths and styles', async (t) => {
    await onLitecanvas(local, 'draw', () => {
        sinon.resetHistory(contextSpy)

        local.rect(10, 20, 30, 40, 2)
        t.is(contextSpy.strokeStyle, colors[2])
        t.true(contextSpy.beginPath.calledOnce)
        t.true(contextSpy.rect.calledWith(9.5, 19.5, 31, 41))
        t.true(contextSpy.stroke.calledOnce)

        sinon.resetHistory(contextSpy)

        local.rectfill(1, 2, 10, 12, '#abc')
        t.is(contextSpy.fillStyle, '#abc')
        t.true(contextSpy.fillRect.calledWith(1, 2, 10, 12))

        sinon.resetHistory(contextSpy)
    })
})

test.serial('circ, circfill, oval, and ovalfill draw ellipses', async (t) => {
    await onLitecanvas(local, 'draw', () => {
        sinon.resetHistory(contextSpy)

        local.circ(50, 60, 15, 3)
        t.is(contextSpy.strokeStyle, colors[3])
        t.true(contextSpy.ellipse.calledWith(50, 60, 15, 15, 0, 0, local.TAU))
        t.true(contextSpy.stroke.calledOnce)

        sinon.resetHistory(contextSpy)

        local.circfill(25, 35, 10, 1)
        t.is(contextSpy.fillStyle, colors[1])
        t.true(contextSpy.ellipse.calledWith(25, 35, 10, 10, 0, 0, local.TAU))
        t.true(contextSpy.fill.calledOnce)

        sinon.resetHistory(contextSpy)

        local.oval(10, 20, 8, 12, '#def')
        t.is(contextSpy.strokeStyle, '#def')
        t.true(contextSpy.ellipse.calledWith(10, 20, 8, 12, 0, 0, local.TAU))
        t.true(contextSpy.stroke.calledOnce)

        sinon.resetHistory(contextSpy)

        local.ovalfill(12, 24, 6, 9, 2)
        t.is(contextSpy.fillStyle, colors[2])
        t.true(contextSpy.ellipse.calledWith(12, 24, 6, 9, 0, 0, local.TAU))
        t.true(contextSpy.fill.calledOnce)

        sinon.resetHistory(contextSpy)
    })
})

test.serial('line, linewidth, and linedash configure stroke and draw segments', async (t) => {
    await onLitecanvas(local, 'draw', () => {
        sinon.resetHistory(contextSpy)

        local.linewidth(2)
        local.linedash([4, 2], 1)

        t.is(contextSpy.lineWidth, 2)
        t.true(contextSpy.setLineDash.calledWith([4, 2]))
        t.is(contextSpy.lineDashOffset, 1)

        local.line(0, 0, 10, 20, 1)
        t.is(contextSpy.strokeStyle, colors[1])
        t.true(contextSpy.moveTo.calledWith(0, 0))
        t.true(contextSpy.lineTo.calledWith(10, 20))
        t.true(contextSpy.stroke.calledOnce)

        sinon.resetHistory(contextSpy)
    })
})

test('shape helpers validate invalid arguments', async (t) => {
    t.throws(() => local.rect(0, 0, 0, 10))
    t.throws(() => local.rectfill(0, 0, -1, 10))
    t.throws(() => local.circ(0, 0, -5))
    t.throws(() => local.oval(0, 0, -1, 5))
    t.throws(() => local.linewidth(-1))
    t.throws(() => local.linedash([]))
})
