/* eslint-disable no-empty */
import _ from 'lodash'
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react'
import { getStrapiURL } from '../utils'
import { useLocale } from './use-locale'

const ProductPageContext = createContext('')

const ProductPageProvaider = (props) => {
  const {
    locale,
  } = useLocale()

  const [isLodaingProductsPage, setIsLodaing] = useState(true)
  const [productPage, setProductPage] = useState({})

  const getProductPage = async () => {
    setIsLodaing(true)
    try {
      const res = await fetch(
        getStrapiURL(
          `/product-page?populate=deep&locale=${locale || 'en'}`,
        ),
      )
      const globalData = await res.json()
      const globalDataAttributes = globalData.data?.attributes
      setProductPage(globalDataAttributes)
      setIsLodaing(false)
    } catch (error) {
      // console.error(error)
      setIsLodaing(false)
    }
  }

  useEffect(() => {
    if ((!productPage || productPage.locale !== locale) && !_.isNull(locale)) {
      getProductPage()
    }
  }, [locale])

  const values = {
    productPage,
    isLodaingProductsPage,
  }

  return (
    <ProductPageContext.Provider value={values} displayName="Product page Context">
      {props.children}
    </ProductPageContext.Provider>
  )
}

const useProductPage = () => {
  const context = useContext(ProductPageContext)

  if (!context) { throw new Error('useLocale must be used within an ProductPageProvaider') }

  return context
}

export { ProductPageProvaider, useProductPage }
