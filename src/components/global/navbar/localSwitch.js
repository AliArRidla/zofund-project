/* eslint-disable no-unused-vars */
import delve from 'dlv'
import _ from 'lodash'
import queryString from 'query-string'
import { navigate } from 'gatsby'
import React, { useEffect, useRef, useState } from 'react'
import { useOnClickOutside } from '../../../utils/hooks'
import NavArrow from '../../../assets/icons/expand_icon.svg'

const LocaleSwitch = ({
  location,
  setLocale,
  localeList,
  locale,
}) => {
  const select = useRef()
  const [selectlocale, setSelectLocale] = useState(_.head(localeList?.filter((loc) => loc.code === locale)))
  const [showing, setShowing] = useState(false)

  const locales = delve(selectlocale, 'code')
  useOnClickOutside(select, () => setShowing(false))
  const changeLocale = (loc) => {
    if (loc.code !== locale) {
      navigate(`${delve(location, 'pathname', '')}?lang=${loc.code}`)
      setLocale(loc.code)

      setTimeout(() => window.location.reload(), 1000)
    }
    setShowing(false)
  }
  useEffect(() => {
    setSelectLocale(_.head(localeList?.filter((loc) => loc.code === locale)))
  }, [location, locale, localeList])
  // console.log('ini local', delve(selectlocale, 'code'))
  // console.log(locales)
  return (
    <div className="block ml-4  " ref={select}>
      <div className='flex items-start justify-center h-6'>
        <button
          className="hover:bg-primary-50 hover:text-primary-600 h-6 focus:bg-primary-50 focus:text-primary-600 focus:outline-none flex items-center justify-between cursor-pointer active-class "
          onClick={() => setShowing(!showing)}
        >
          <span className={`${locales !== 'en' ? 'text-[12px]' : 'text-[10px]'} tracking-[1.5px] font-medium leading-5 font-inter uppercase block break-keep`}>{delve(selectlocale, 'name')}</span>
          <span className="material-symbols-outlined search-icon top"><NavArrow width={15} /></span>
        </button>
      </div>
      <div
        className={`
        origin-top-right 
        absolute         
        w-24
        bg-muted-light  
        rounded-sm        
        z-10
        ${showing ? 'absolute' : 'hidden'} `}

      >
        <div
          className="rounded-sm"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="options-menu"
        >
          {localeList
            && localeList.map((loc) => (
              <div
                key={loc.id}
                onClick={() => changeLocale(loc)}
                // eslint-disable-next-line react/no-unknown-property
                locale={loc}
                className={`
                bg-muted-light
                  rounded-sm
                  px-[15px]
                  py-[15px]
                  flex flex-col gap-[32px]
                   tracking-[1.5px] font-medium leading-5
                  ${locale !== 'en' || null ? 'text-[12px]' : 'text-[10px]'}
                  `}
                role="menuitem"
              >
                <span className={loc.code !== locale ? `${locale !== 'en' || null ? 'text-[12px]' : 'text-[10px]'} tracking-[1.5px] font-medium leading-5 hover:text-secondary cursor-pointer` : `${locale !== 'en' || '' ? 'text-[12px]' : 'text-[10px]'} tracking-[1.5px] font-medium leading-5 text-text-lightest hover:text-text-lightest cursor-default`}>
                  <span>{loc?.name}</span>
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default LocaleSwitch
