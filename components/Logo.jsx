
'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function Logo({ size=140 }) {
  const { theme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(()=>setMounted(true),[])
  if (!mounted) return null
  const src = theme === 'dark' ? '/logo-dark.png' : '/logo-light.png'
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
      <Image src={src} alt="CONECTAPRO" width={size} height={size} priority />
    </motion.div>
  )
}
