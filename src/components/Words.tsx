import type { ElementType } from 'react'

interface Props {
  text: string
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
}

/** Headline that reveals word by word (animated by useReveal in App). */
export default function Words({ text, as = 'h2', className = '' }: Props) {
  const Tag = as as ElementType
  return (
    <Tag className={`words ${className}`} data-words>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="w">
            <span className="wi">{w}</span>
          </span>{' '}
        </span>
      ))}
    </Tag>
  )
}
