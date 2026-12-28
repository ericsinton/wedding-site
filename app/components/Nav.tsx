'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '../lib/supabase'
import { getTheme } from '../lib/useAuth'

type NavSettings = {
  our_story: boolean
  travel: boolean
  registry: boolean
  faq: boolean
}

export default function Nav() {
  const [settings, setSettings] = useState<NavSettings | null>(null)
  const [homeHref, setHomeHref] = useState('/home')

  useEffect(() => {
    const fetchSettings = async () => {
      const theme = getTheme()
      const { data } = await supabase
        .from('site_settings')
        .select('value')
        .eq('key', 'nav_visibility')
        .single()

      const navVis = data?.value ? JSON.parse(data.value) : {}

      setHomeHref(theme === 'retro' ? '/home-retro' : '/home')
      setSettings({
        our_story: navVis.our_story ?? true,
        travel: navVis.travel ?? true,
        registry: navVis.registry ?? true,
        faq: navVis.faq ?? true,
      })
    }
    fetchSettings()
  }, [])

  return (
    <nav>
      {settings?.our_story && <Link href="/our-story">Our Story</Link>}
      {settings?.travel && <Link href="/travel">Travel</Link>}
      <Link href={homeHref} className="nav-monogram">E & K</Link>
      {settings?.registry && <Link href="/registry">Registry</Link>}
      {settings?.faq && <Link href="/faq">FAQ</Link>}
      <Link href="/rsvp" style={{ color: 'var(--gold)' }}>RSVP</Link>
    </nav>
  )
}
