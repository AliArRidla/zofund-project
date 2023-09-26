/* eslint-disable no-unused-vars */
import delve from 'dlv'
import _ from 'lodash'
import queryString from 'query-string'
import { navigate } from 'gatsby'
import React, { useEffect, useRef, useState } from 'react'
import { useOnClickOutside } from '../../../utils/hooks'
import { useLocale } from '../../../hooks/use-locale'

const LocaleSwitch = ({
  location,
  setLocale,
  localeList,
}) => {
  const parsed = queryString.parse(delve(location, 'search'))
  const lang = delve(parsed, 'lang', 'en')

  const select = useRef()
  const [locales, setLocales] = useState(localeList?.filter((loc) => loc.code !== lang))
  const [selectlocale, setSelectLocale] = useState(_.head(localeList?.filter((loc) => loc.code === lang)))
  const [showing, setShowing] = useState(false)

  useOnClickOutside(select, () => setShowing(false))

  const changeLocale = (loc) => {
    navigate(`${delve(location, 'pathname')}?lang=${loc.code}`)
    setLocale(loc.code)
    setSelectLocale(loc)
    setShowing(false)
  }

  useEffect(() => {
    const defaultLocale = localeList?.filter((loc) => loc.isDefault)
    setLocale(defaultLocale?.code)
  }, [localeList])
  const { locale } = useLocale()

  return (
    <div className="block ml-4 " ref={select}>
      <div className='flex items-start justify-center min-h-[24px]'>
        <button
          className=" hover:bg-primary-50 hover:text-primary-600 focus:bg-primary-50 focus:text-primary-600 focus:outline-none flex items-center justify-between cursor-pointer "
          onClick={() => setShowing(!showing)}
        >
          <span className='text-xs font-bold font-inter uppercase block'>{delve(selectlocale, 'name')}</span>
        </button>
      </div>
      <div
        className={`
        origin-top-right 
        absolute 
        mt-2 
        w-24
        shadow-lg
        bg-white
        ${showing ? 'absolute' : 'hidden'} `}

      >
        <div
          className="py-1 pt-[10px]"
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
                className='
                  bg-secondary-lightest
                  px-[15px]
                  py-[15px]
                  flex flex-col gap-[32px]'
                role="menuitem"
              >
                <span className={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} hover:text-secondary cursor-pointer`}>
                  <span onClick={() => setLocales(loc)}>{loc.name}</span>
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}

export default LocaleSwitch
