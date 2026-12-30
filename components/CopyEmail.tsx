'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { profile } from '@/lib/content'

export default function CopyEmail() {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email copied')
    } catch {
      setStatus('Select the address to copy it')
    }
    setTimeout(() => setStatus(''), 2400)
  }
  return (
    <div className="email">
      <a href={'mailto:' + profile.email}>{profile.email}</a>
      <button className="round" onClick={copy} aria-label="Copy email address">
        {status === 'Email copied' ? <Check size={18} /> : <Copy size={18} />}
      </button>
      <small role="status">{status}</small>
    </div>
  )
}
