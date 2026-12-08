import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

interface CountUpProps {
  /** Stat string such as "1,000", "100+", "PKR 2M", or non-numeric text like "Free". */
  value: string
  /** Animation duration in seconds. */
  duration?: number
  className?: string
}

const NUMBER_PATTERN = /^(.*?)(\d[\d,]*(?:\.\d+)?)(.*)$/
const MILLION_SUFFIX_PATTERN = /^([mM])(\+?)$/

/**
 * Animates the numeric portion of a stat value from 0 to its target when scrolled into view.
 * Values with an "M" suffix (e.g. "PKR 2M") count up through K and M so they stay in sync
 * with larger numbers. Non-numeric values (e.g. "All", "Free") render as-is.
 */
export function CountUp({ value, duration = 1.4, className }: CountUpProps) {
  const match = value.match(NUMBER_PATTERN)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const prefersReducedMotion = useReducedMotion()

  const prefix = match?.[1] ?? ''
  const rawNumber = match?.[2] ?? ''
  const rawSuffix = match?.[3] ?? ''

  const millionMatch = rawSuffix.match(MILLION_SUFFIX_PATTERN)
  const isMillionScaled = Boolean(millionMatch)
  const millionUnit = millionMatch?.[1] ?? 'M'
  const suffix = millionMatch ? millionMatch[2] : rawSuffix

  const hasCommas = rawNumber.includes(',')
  const decimalPart = rawNumber.split('.')[1]
  const decimals = decimalPart ? decimalPart.length : 0
  const baseTarget = rawNumber ? Number(rawNumber.replace(/,/g, '')) : NaN
  const isAnimatable = Boolean(match) && Number.isFinite(baseTarget)
  const animationTarget = isMillionScaled ? baseTarget * 1_000_000 : baseTarget

  const formatParams = {
    isMillionScaled,
    animationTarget,
    baseTarget,
    decimals,
    hasCommas,
    millionUnit,
  }

  const [displayValue, setDisplayValue] = useState<string>(() => {
    if (!isAnimatable) return rawNumber
    if (prefersReducedMotion) return formatCountUpValue(animationTarget, true, formatParams)
    return formatCountUpValue(0, false, formatParams)
  })

  useEffect(() => {
    if (!isAnimatable) return
    const params = {
      isMillionScaled,
      animationTarget,
      baseTarget,
      decimals,
      hasCommas,
      millionUnit,
    }
    if (prefersReducedMotion) {
      setDisplayValue(formatCountUpValue(animationTarget, true, params))
      return
    }
    if (!isInView) return

    const controls = animate(0, animationTarget, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(formatCountUpValue(latest, false, params))
      },
      onComplete: () => {
        setDisplayValue(formatCountUpValue(animationTarget, true, params))
      },
    })

    return () => controls.stop()
  }, [
    isAnimatable,
    isInView,
    prefersReducedMotion,
    animationTarget,
    baseTarget,
    decimals,
    hasCommas,
    isMillionScaled,
    millionUnit,
    duration,
  ])

  if (!isAnimatable) {
    return <span className={className}>{value}</span>
  }

  return (
    <span ref={ref} className={className} aria-label={value}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  )
}

function formatCountUpValue(
  latest: number,
  isFinal: boolean,
  params: {
    isMillionScaled: boolean
    animationTarget: number
    baseTarget: number
    decimals: number
    hasCommas: boolean
    millionUnit: string
  }
): string {
  const { isMillionScaled, animationTarget, baseTarget, decimals, hasCommas, millionUnit } = params
  if (!isMillionScaled) {
    return formatNumber(latest, decimals, hasCommas)
  }
  if (isFinal || latest >= animationTarget) {
    return `${formatNumber(baseTarget, decimals, hasCommas)}${millionUnit}`
  }
  if (latest >= 1_000_000) {
    const tenths = Math.floor((latest / 1_000_000) * 10) / 10
    return `${tenths.toFixed(1)}${millionUnit}`
  }
  if (latest >= 1_000) {
    return `${Math.floor(latest / 1_000)}K`
  }
  return '0'
}

function formatNumber(num: number, decimals: number, useCommas: boolean): string {
  const fixed = decimals > 0 ? Number(num.toFixed(decimals)) : Math.round(num)
  if (useCommas) {
    return fixed.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  }
  return decimals > 0 ? fixed.toFixed(decimals) : String(fixed)
}
