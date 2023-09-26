import React from 'react'
import CustomLink from '../../shared/custom-link'
import { useLocale } from '../../../hooks/use-locale'

function LinksBlock(props) {
  const { link, location } = props
  const locale = useLocale
  return (
    <div className={`block space-y-3 md:flex md:justify-center md:space-y-0 space-x-2 pb-[50px] ${location?.pathname === '/no-found/' ? 'px-5' : 'ptx-0'}`}>
      {link
        && link.map((button, i) => (
          <button
            key={`no-found-${i}`}
            className={'border border-secondary hover:bg-secondary-lighter hover:text-secondary py-2 px-6 min-h-[43px] w-full md:max-w-[171px] rounded-sm not-line'}>
            <CustomLink customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} font-medium text-secondary`} {...button} />
          </button>
        ))}
    </div>
  )
}

export default LinksBlock
