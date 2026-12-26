import {useEffect, useRef} from 'react'
import Box from '@mui/material/Box'

const SPACING = 28 // px between dots
const SPEED = 8 // px per second along each axis, so the grid drifts at 45 degrees
const WAVE_HEIGHT = 7 // px a dot moves at a crest
const WAVE_LENGTH = 340 // px between crests
const WAVE_PERIOD = 9 // seconds for a crest to travel one wave length

// Draws the grid as it looks `seconds` into the animation. The grid drifts up
// and to the right, and waves roll through it in the same direction.
function draw(context, width, height, seconds) {
  context.clearRect(0, 0, width, height)
  context.fillStyle = '#fff'

  const drift = (seconds * SPEED) % SPACING
  for (let x = drift - SPACING; x < width + SPACING; x += SPACING) {
    for (let y = -drift; y < height + SPACING; y += SPACING) {
      const along = (x - y) / Math.SQRT2 // distance along the 45 degree line
      const across = (x + y) / Math.SQRT2
      const wave = Math.sin(
        2 * Math.PI * (along / WAVE_LENGTH - seconds / WAVE_PERIOD) +
          across / 120
      )
      // Push dots sideways to the direction of travel, brighter at the crests.
      const offset = (wave * WAVE_HEIGHT) / Math.SQRT2
      context.globalAlpha = 0.05 + 0.01 * (wave + 1)
      context.beginPath()
      context.arc(x + offset, y + offset, 1.3, 0, 2 * Math.PI)
      context.fill()
    }
  }
}

export default function DotWaves() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame

    const render = (now) => {
      const still = reducedMotion.matches
      draw(
        context,
        canvas.clientWidth,
        canvas.clientHeight,
        still ? 0 : now / 1000
      )
      if (!still) frame = requestAnimationFrame(render)
    }
    const start = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(render)
    }
    // Match the backing store to the screen so dots stay sharp.
    const resize = () => {
      const scale = window.devicePixelRatio || 1
      canvas.width = canvas.clientWidth * scale
      canvas.height = canvas.clientHeight * scale
      context.setTransform(scale, 0, 0, scale, 0, 0)
      start()
    }

    resize()
    window.addEventListener('resize', resize)
    reducedMotion.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      reducedMotion.removeEventListener('change', start)
    }
  }, [])

  return (
    <Box
      component="canvas"
      ref={ref}
      aria-hidden="true"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  )
}
