import { useEffect, useRef } from 'react'

function createNodes(count) {
  const nodes = []
  for (let i = 0; i < count; i += 1) {
    // Concentrate nodes in the right-hand cyber illustration, especially the top-right network region
    const inTopRightCluster = i < Math.floor(count * 0.58)
    const inBottomCluster = !inTopRightCluster && i < Math.floor(count * 0.78)

    let nx
    let ny
    if (inTopRightCluster) {
      nx = 0.54 + Math.random() * 0.48
      ny = -0.02 + Math.random() * 0.54
    } else if (inBottomCluster) {
      nx = 0.46 + Math.random() * 0.54
      ny = 0.68 + Math.random() * 0.34
    } else {
      nx = 0.44 + Math.random() * 0.56
      ny = 0.06 + Math.random() * 0.9
    }

    const isHub = i % 7 === 0
    nodes.push({
      nx,
      ny,
      x: 0,
      y: 0,
      ox: 0,
      oy: 0,
      vx: 0,
      vy: 0,
      radius: isHub ? 4.4 + Math.random() * 2.2 : 2.1 + Math.random() * 2.0,
      phase: Math.random() * Math.PI * 2,
      driftSpeed: 0.45 + Math.random() * 0.65,
      driftAmpX: 6 + Math.random() * 10,
      driftAmpY: 5 + Math.random() * 9,
      isHub,
    })
  }
  return nodes
}

export default function HeroNetworkOverlay({ containerRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef?.current || canvas?.parentElement
    if (!canvas || !container) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let width = container.clientWidth
    let height = container.clientHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    const nodeCount = width < 760 ? 24 : 44
    const nodes = createNodes(nodeCount)

    const mouse = {
      x: width * 0.82,
      y: height * 0.22,
      active: false,
      strength: 0,
    }

    const syncSize = () => {
      width = container.clientWidth
      height = container.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      for (const node of nodes) {
        if (node.x === 0 && node.y === 0) {
          node.x = node.nx * width
          node.y = node.ny * height
        }
      }
    }

    syncSize()

    const resizeObserver = new ResizeObserver(syncSize)
    resizeObserver.observe(container)

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
      mouse.active = true
    }

    const handlePointerLeave = () => {
      mouse.active = false
    }

    container.addEventListener('pointermove', handlePointerMove, { passive: true })
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true })

    let rafId = 0
    let startTime = performance.now()

    const render = (now) => {
      const elapsed = (now - startTime) * 0.001

      // Smoothly ease hover strength in and out
      const targetStrength = mouse.active ? 1 : 0
      mouse.strength += (targetStrength - mouse.strength) * 0.08

      ctx.clearRect(0, 0, width, height)

      const linkDist = Math.min(185, Math.max(125, width * 0.13))
      const mouseRadius = Math.min(250, Math.max(170, width * 0.18))
      const mouseLinkDist = Math.min(220, Math.max(150, width * 0.16))

      // Update node positions with gentle ambient drift + hover spring displacement
      for (const node of nodes) {
        const ambientX = reducedMotion ? 0 : Math.cos(elapsed * node.driftSpeed + node.phase) * node.driftAmpX
        const ambientY = reducedMotion ? 0 : Math.sin(elapsed * node.driftSpeed * 0.85 + node.phase) * node.driftAmpY

        const baseX = node.nx * width + ambientX
        const baseY = node.ny * height + ambientY

        let targetOx = 0
        let targetOy = 0

        if (mouse.strength > 0.01 && !reducedMotion) {
          const dx = mouse.x - baseX
          const dy = mouse.y - baseY
          const dist = Math.hypot(dx, dy)

          if (dist < mouseRadius && dist > 1) {
            const falloff = 1 - dist / mouseRadius
            // Gently pull outer nodes toward cursor and softly part very close nodes for fluid movement
            const pull = dist < 58 ? -falloff * 22 : falloff * 30
            targetOx = (dx / dist) * pull * mouse.strength
            targetOy = (dy / dist) * pull * mouse.strength
          }
        }

        // Spring physics for smooth elastic motion
        node.vx = (node.vx + (targetOx - node.ox) * 0.09) * 0.78
        node.vy = (node.vy + (targetOy - node.oy) * 0.09) * 0.78
        node.ox += node.vx
        node.oy += node.vy

        node.x = baseX + node.ox
        node.y = baseY + node.oy
      }

      // Draw connections between nearby nodes
      ctx.lineCap = 'round'
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.hypot(dx, dy)
          if (dist > linkDist) continue

          const proximity = 1 - dist / linkDist

          // Boost glow when the edge is near the hovered cursor
          let hoverBoost = 0
          if (mouse.strength > 0.01) {
            const midX = (a.x + b.x) * 0.5
            const midY = (a.y + b.y) * 0.5
            const md = Math.hypot(mouse.x - midX, mouse.y - midY)
            if (md < mouseRadius) {
              hoverBoost = (1 - md / mouseRadius) * mouse.strength
            }
          }

          const alpha = Math.min(0.85, proximity * (0.32 + hoverBoost * 0.52))
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = `rgba(124, 240, 246, ${alpha.toFixed(3)})`
          ctx.lineWidth = 1.05 + hoverBoost * 1.15
          ctx.stroke()
        }
      }

      // Draw active hover connections from cursor to nearby nodes
      if (mouse.strength > 0.02) {
        for (const node of nodes) {
          const dx = mouse.x - node.x
          const dy = mouse.y - node.y
          const dist = Math.hypot(dx, dy)
          if (dist > mouseLinkDist) continue

          const proximity = (1 - dist / mouseLinkDist) * mouse.strength
          ctx.beginPath()
          ctx.moveTo(mouse.x, mouse.y)
          ctx.lineTo(node.x, node.y)
          ctx.strokeStyle = `rgba(145, 248, 252, ${(proximity * 0.78).toFixed(3)})`
          ctx.lineWidth = 1.1 + proximity * 1.1
          ctx.stroke()

          // Subtle moving data pulse along hovered connection
          if (!reducedMotion && proximity > 0.22) {
            const t = (elapsed * 0.9 + node.phase) % 1
            const px = node.x + dx * t
            const py = node.y + dy * t
            ctx.beginPath()
            ctx.arc(px, py, 1.8, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(210, 254, 255, ${(proximity * 0.9).toFixed(3)})`
            ctx.fill()
          }
        }

        // Soft glowing cursor node
        ctx.save()
        ctx.beginPath()
        ctx.arc(mouse.x, mouse.y, 4.2, 0, Math.PI * 2)
        ctx.shadowColor = 'rgba(116, 242, 248, 0.95)'
        ctx.shadowBlur = 16
        ctx.fillStyle = `rgba(165, 250, 255, ${(0.75 * mouse.strength).toFixed(3)})`
        ctx.fill()
        ctx.restore()
      }

      // Draw glowing cyan nodes
      for (const node of nodes) {
        let hoverBoost = 0
        if (mouse.strength > 0.01) {
          const md = Math.hypot(mouse.x - node.x, mouse.y - node.y)
          if (md < mouseRadius) {
            hoverBoost = (1 - md / mouseRadius) * mouse.strength
          }
        }

        const r = node.radius + hoverBoost * 1.8
        const alpha = Math.min(0.96, 0.56 + hoverBoost * 0.4)

        ctx.save()
        ctx.beginPath()
        ctx.arc(node.x, node.y, r, 0, Math.PI * 2)
        ctx.shadowColor = 'rgba(104, 236, 244, 0.9)'
        ctx.shadowBlur = (node.isHub ? 14 : 9) + hoverBoost * 10
        ctx.fillStyle = `rgba(128, 243, 248, ${alpha.toFixed(3)})`
        ctx.fill()
        ctx.restore()
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(render)
      }
    }

    rafId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [containerRef])

  return <canvas ref={canvasRef} className="sg-hero-network" aria-hidden="true" />
}

