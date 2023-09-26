/* eslint-disable no-empty */
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react'
import queryString from 'query-string'
import { getStrapiURL } from '../utils'

const LocaleContext = createContext('')

const LocaleProvider = (props) => {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const { query } = queryString.parseUrl(url)
  const [isLodaing, setIsLodaing] = useState(false)
  const [locale, setLocale] = useState(query.lang || 'en')
  const [localeList, setLocaleList] = useState()

  const getLocale = async () => {
    setIsLodaing(true)
    try {
      const res = await fetch(
        getStrapiURL(
          '/i18n/locales',
        ),
      )
      const localeData = await res.json()
      setLocaleList(localeData)
      setIsLodaing(false)
    } catch (error) {
      // console.error(error)
      setIsLodaing(false)
    }
  }
  useEffect(() => {
    if (!localeList) {
      getLocale()
    }
  }, [])

  const values = {
    localeList,
    isLodaing,
    locale,
    setLocale,
  }

  return (
    <LocaleContext.Provider value={values} displayName="Locale Context">
      {props.children}
    </LocaleContext.Provider>
  )
}

const useLocale = () => {
  const context = useContext(LocaleContext)

  if (!context) { throw new Error('useLocale must be used within an LocaleProvider') }

  return context
}

export { LocaleProvider, useLocale }
