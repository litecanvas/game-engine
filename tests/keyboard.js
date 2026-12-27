import test from 'ava'
import litecanvas from '../src/index.js'

test('window blur clears pending key presses before the next update', async (t) => {
    const local = litecanvas({ global: false })
    t.teardown(() => local.quit())

    await onLitecanvas(local, 'init', () => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }))
        window.dispatchEvent(new KeyboardEvent('keyup', { key: ' ' }))
        t.false(local.iskeydown())
        t.true(local.iskeypressed('space'))

        window.dispatchEvent(new Event('blur'))
        t.false(local.iskeypressed())
        t.is(local.lastkey(), 'space')

        window.dispatchEvent(new Event('focus'))
        window.dispatchEvent(new KeyboardEvent('keydown', { key: ' ' }))
        t.true(local.iskeypressed('space'))
    })
})
