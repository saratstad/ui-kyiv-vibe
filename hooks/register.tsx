import type { Register } from 'claude-code'

import { SCENE } from './scene'

// Veil: white 35%→50% light, gray-900 45%→60% dark; glass keeps the app panels see-through.
export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const set = await $.theme.set({ backdrop: { scene: 'ui-kyiv-vibe', glass: { blur: 10, opacity: 0.35 } } })
    if (!set.isDrawn) $.ui.status(set.reason)
    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') return next(e)
    const { Svg } = $.ui.resolve(e)
    return <Svg source={SCENE} alt="Faint sunset courtyard with trees and apartment blocks" />
  })
}
