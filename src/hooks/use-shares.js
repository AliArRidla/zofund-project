// create custom hook to get shares data
import _ from 'lodash'
import qs from 'qs'
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react'
import { getStrapiURL } from '../utils'
import { useLocale } from './use-locale'

const SharesContext = createContext('')
const isBrowser = typeof window !== 'undefined'

const SharesProvaider = (props) => {
  const {
    locale,
  } = useLocale()

  const [isLodaing, setIsLodaing] = useState(true)
  const [shares, setShares] = useState(() => {
    if (isBrowser) {
      const saved = window.localStorage.getItem('shares') || '{}'
      const initialValue = _.isEmpty(saved) && JSON.parse(saved)
      return initialValue || undefined
    }
  })
  const query = qs.stringify(
    {
      fields: ['label', 'value'],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const getShares = async () => {
    setIsLodaing(true)
    try {
      const res = await fetch(
        getStrapiURL(
          `/share-class-types?${query}&locale=${locale || 'en'}`,
        ),
      )
      const shareData = await res.json()
      const shareDataArray = shareData.data
      setShares(shareDataArray)
      if (isBrowser) {
        window.localStorage.setItem('shares', JSON.stringify(shareDataArray))
      }
      setIsLodaing(false)
    } catch (error) {
      // console.error(error)
      setIsLodaing(false)
    }
  }

  useEffect(() => {
    if ((!shares || shares.locale !== locale) && !_.isNull(locale)) {
      getShares()
    }
  }, [locale])

  const values = {
    shares,
    isLodaing,
  }

  return (
    <SharesContext.Provider value={values}>
      {props.children}
    </SharesContext.Provider>
  )
}

const useShares = () => useContext(SharesContext)

export {
  SharesProvaider,
  useShares,
}
