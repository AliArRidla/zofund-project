/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React from 'react'
import delve from 'dlv'
import { Spinner, LayoutProduct } from '../../../../components'
import { useProductPage } from '../../../../hooks/use-products'
import DocumentsDesktopView from './componets/documentsDesktopView'
import DocumentsMobileView from './componets/documentsMobileView'
import { useBreakpoint } from '../../../../hooks/use-breakpoints'
import AuthService from '../../../../services/auth.service'
import { sanitizedData } from '../../../../helpers/format-description'
import { useLocale } from '../../../../hooks/use-locale'

const DocumentsView = ({
  data,
  isLoading,
  isError,
  status,
  slug,
  path,
  uri,
}) => {
  const { productPage, isLodaingProductsPage } = useProductPage()
  const { breakpoint } = useBreakpoint()

  const getStrapiLocale = (codeLocale) => {
    switch (codeLocale) {
      case 'en':
        return 'EN'
      case 'zh-CN':
        return 'zh_CN'
      case 'zh-Hant':
        return 'zh_Hant'
      // Add more cases here if you have more locales
      default:
        return 'en' // Default to 'en' if no match is found
    }
  }

  const { locale } = useLocale()

  const strapiLocale = getStrapiLocale(locale)

  const documents = _.groupBy(
    delve(
      data,
      `attributes.document_block_private_${strapiLocale}.data.attributes.document`,
      [],
    ),
    'type',
  )
  // console.log('private', documents)
  const { logout } = AuthService
  // create switch case for order

  const getOrder = (type) => {
    switch (type) {
      case 'Fund Factsheet':
        return 1
      case 'Offering Documents':
        return 2
      case 'Announcements':
        return 3
      default:
        return 4
    }
  }
  const documentsOrderForMobileView = _.orderBy(
    _.mapValues(documents, (value, key) => ({
      children: value,
      title: key,
      id: getOrder(key),
    })),
    'id',
    'asc',
  )

  if (isLoading && isLodaingProductsPage) {
    return <Spinner />
  }

  if (isError && status === 'error') {
    logout()
  }

  return (
    <LayoutProduct
      data={data}
      productPage={productPage}
      urlGoBack={'/dashboard/private-funds/'}
      path={path}
      slug={slug}
      uri={`/dashboard/${uri}`}
    >
      <div className="container mx-auto pt-[0px] pb-[50px] px-5">
        {breakpoint < 821 ? (
          <DocumentsMobileView
            fieldsTable={_.get(productPage, 'documentsType.fieldsTable')}
            productPage={productPage}
            data={documentsOrderForMobileView}
            documents={documents}
          />
        ) : (
          <DocumentsDesktopView
            productPage={productPage}
            documents={documents}
          />
        )}
        <div className="container mx-auto md:flex md:flex-row flex-wrap md:justify-center mb-[160px]">
          <p
            className="body-3 disclaimer text-muted-tag"
            dangerouslySetInnerHTML={sanitizedData(
              _.get(productPage, 'documentRisk'),
            )}
          ></p>
        </div>
      </div>
    </LayoutProduct>
  )
}

export default DocumentsView
