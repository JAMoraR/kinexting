'use client'

import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/next'

/** Analytics uses search params; do not render that boundary during static SSR. */
export default function SiteAnalytics() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  return mounted ? <Analytics /> : null
}
