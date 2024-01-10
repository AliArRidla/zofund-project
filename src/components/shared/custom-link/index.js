import React from 'react'
import { navigate } from 'gatsby'
import { useLocale } from '../../../hooks/use-locale'
import OpenInNewIcon from '../../../assets/icons/open_in_new_icon.svg'

const CustomLink = ({
  label,
  href,
  target,
  isExternal,
  customCss,
  extraCss,
  hasAnimation = false,
  onClick,
  tabindex,
}) => {
  const locales = useLocale()

  const handleClick = (e) => {
    // If the link is not external, prevent the default action
    // and manually navigate to the new page without scrolling to the top
    if (!isExternal) {
      e.preventDefault()
      navigate(`${href}?lang=${locales.locale}`, {
        state: { noScroll: true }, // Pass a state object to the new page
      })
    }

    if (onClick) {
      onClick()
    }
  }

  if (isExternal) {
    return (
      <a
        tabIndex={tabindex}
        onClick={handleClick}
        href={href}
        target={target}
        className={`flex items-center ${extraCss} active-class`}
      >
        <span className={`${customCss}hover:text-secondary `}>{label}</span>
        <span className="material-symbols-outlined !text-[15px]">
          <OpenInNewIcon width={13} className="hover:text-secondary"/>
        </span>
      </a>
    )
  }

  return (
    <div
      className={`${extraCss} flex items-center cursor-pointer`}
      onClick={handleClick}
    >
      <div tabIndex={tabindex}>
        <span className={customCss}>{label}</span>
        {hasAnimation && <span className="hover-btn-animation"></span>}
      </div>
    </div>
  )
}

CustomLink.defaultProps = {
  extraCss: 'justify-center',
}

export default CustomLink
