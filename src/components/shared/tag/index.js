import React from 'react'
import { useLocale } from '../../../hooks/use-locale'

// create a Tag component to pass text and color as props

function Tag({
  text,
  color,
  hoverColor,
  hasHover = true,
}) {
  const locale = useLocale()
  return (
    <div
      className={`
      ${hasHover ? 'cursor-pointer' : 'cursor-default'}
      leading-none
      border-${color}
      hover:border-${hoverColor}
      border
      px-3 
      py-0
      w-fit      
      text-${color}
      hover:text-${hoverColor}
      rounded-sm`
      }
    >
      <span className={
        `${locale.locale !== 'en' ? 'tag text-[12px]' : 'tag'}
        ${hasHover ? 'text-inherit' : 'text-rose'}
        `
      }>{text}</span>
    </div>
  )
}

export default Tag
