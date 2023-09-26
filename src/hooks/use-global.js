/* eslint-disable no-unused-vars */
/* eslint-disable no-empty */
import _ from 'lodash'
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react'
import { useCookies } from 'react-cookie'
import { getStrapiURL } from '../utils'
import { useLocale } from './use-locale'

const GlobalContext = createContext('')
const isBrowser = typeof window !== 'undefined'

const GlobalProvider = (props) => {
  const {
    locale,
  } = useLocale()
  const [cookies, setCookie] = useCookies(['acceptDisclouser'])

  const [isLodaing, setIsLodaing] = useState(true)
  const [global, setGlobal] = useState({})

  const getGlobalGlobal = async () => {
    setIsLodaing(true)
    try {
      const res = await fetch(
        getStrapiURL(
          `/global?populate=deep,10&locale=${locale || 'en'}`,
        ),
      )
      const globalData = await res.json()
      const globalDataAttributes = globalData.data?.attributes
      setGlobal(globalDataAttributes)
    } catch (error) {
      // console.error(error)
    } finally {
      setIsLodaing(false)
    }
  }

  useEffect(() => {
    if ((!global || global.locale !== locale) && !_.isNull(locale)) {
      getGlobalGlobal()
    }
  }, [locale])

  const onAcceptDisclouser = () => {
    setCookie(
      'acceptDisclouser',
      'true',
      {
        path: '/',
        expires: new Date(Date.now() + (24 * 60 * 60 * 1000)),
      },
    ) // 24 hours
  }

  const values = {
    global,
    isLodaing,
    onAcceptDisclouser,
  }

  return (
    <GlobalContext.Provider value={values} displayName="Global Context">
      {props.children}
    </GlobalContext.Provider>
  )
}

const useGlobal = () => {
  const context = useContext(GlobalContext)

  if (!context) { throw new Error('useLocale must be used within an GlobalProvider') }

  return context
}

export { GlobalProvider, useGlobal }
