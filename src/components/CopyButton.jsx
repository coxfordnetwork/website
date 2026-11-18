import { clsx } from 'clsx'
import { useState } from 'react'
import copyText from '../utils/copyText'

/** Copies `text` to the clipboard and confirms for two seconds. */
export default function CopyButton({ text, label = 'Copy', title, className }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      className={clsx('tw-btn tw-normal-case', className)}
      title={title}
      onClick={() => {
        copyText(text)
          .then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          })
          .catch(() => {})
      }}
    >
      {copied ? 'Copied ✓' : label}
    </button>
  )
}
