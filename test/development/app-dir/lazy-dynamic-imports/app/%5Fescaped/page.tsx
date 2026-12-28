'use client'

import { useState } from 'react'

export default function Page() {
  const [message, setMessage] = useState('load')
  return (
    <button
      id="load-escaped"
      onClick={async () => {
        const { message } = await import('./message')
        setMessage(message)
      }}
    >
      {message}
    </button>
  )
}
