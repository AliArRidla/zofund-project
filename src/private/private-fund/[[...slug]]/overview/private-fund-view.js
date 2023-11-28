/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React, { useState, useEffect, useCallback } from 'react'
import delve from 'dlv'
import {
  Spinner,
  Select,
  TableProduct,
  LayoutProduct,
} from '../../../../components'
import { useProductPage } from '../../../../hooks/use-products'
import { sanitizedData } from '../../../../helpers/format-description'
import getLocaleVariable from '../../../../helpers/get-locale-key-value'
import { useLocale } from '../../../../hooks/use-locale'
import AuthService from '../../../../services/auth.service'

const PublicFundView = ({
  data,
  isLoading,
  isError,
  status,
  slug,
  path,
  uri,
}) => {
  const { productPage, isLodaingProductsPage } = useProductPage()
  const [options, setOptions] = useState([])
  const [shareClass, setShareClass] = useState([])
  const { logout } = AuthService
  const { locale } = useLocale()
  const onChangeAssetClass = (value) => {
    _.filter(delve(data, 'attributes.share_class_privates.data'), (share) => {
      if (share.attributes.subFundCode === value.value) {
        setShareClass(share)
      }
    })
  }

  useEffect(() => {
    // Logika untuk mengupdate productPage.shareClassFilterLabel berdasarkan perubahan locale
    const newShareClassFilterLabel = `${_.get(productPage, 'shareClassFilterLabel')}` // Logika Anda di sini
    productPage.shareClassFilterLabel = newShareClassFilterLabel
  }, [locale])

  useEffect(() => {
    const optionsReduced = _.reduce(
      delve(data, 'attributes.share_class_privates.data'),
      (acc, share) => {
        acc.push({
          // value: share.attributes.subFundCode,
          // label: share.attributes.codeClassCurrency,
          value: share.attributes.subFundCode,
          label2: share.attributes.codeClassCurrency,
          label: share.attributes[getLocaleVariable(locale, 'codeClassCurrency')],
          sorting: share.attributes.id_sort,
        })
        return acc
      },
      [],
    )

    // map options where value is a-usd as first order
    // const filteredOptions = _.sortBy(optionsReduced, (option) => {
    //   if (option.label === 'R-USD') {
    //     return 0
    //   }
    //   return 1
    // })
    const filteredOptions = _.sortBy(optionsReduced, 'sorting')

    const newLabel = `${_.get(productPage, 'shareClassFilterLabel')}`

    const select = [
      {
        options: filteredOptions,
        placeholder: null,
        // label: `${_.get(productPage, 'shareClassFilterLabel')}`,
        label: newLabel,
        onChange: onChangeAssetClass,
      },
    ]
    setOptions(select)
  }, [data, locale, productPage.shareClassFilterLabel])

  useEffect(() => {
    // setShareClass(_.head(delve(data, 'attributes.share_class_privates.data')))
    const shareClassesData = delve(data, 'attributes.share_class_privates.data')

    // Sort the share classes by id_sort
    const sortedShareClasses = _.orderBy(shareClassesData, ['attributes.id_sort'], ['asc'])

    // Get the first share class after sorting
    const firstShareClass = _.head(sortedShareClasses)

    // Set ShareClass with the first item
    setShareClass(firstShareClass)
  }, [data])

  if (isLoading && isLodaingProductsPage) {
    return <Spinner />
  }

  if (isError && status === 'error') {
    logout()
  }

  return (
    <LayoutProduct
      path={path}
      data={data}
      productPage={productPage}
      slug={slug}
      uri={`/dashboard/${uri}`}
      urlGoBack={'/dashboard/private-funds/'}
    >
      <div className="container mx-auto flex flex-col pt-[50px] px-5">
        <div className="mb-[100px]">
          <div
            dangerouslySetInnerHTML={{
              __html: delve(
                data,
                `attributes.${getLocaleVariable(locale, 'overviewText')}`,
              ),
            }}
            className="prose container body-2"
          />
        </div>
        <div className="mb-[100px]">
          <h4 className="mb-4">
            {delve(productPage, 'fundInformationBlock.title')}
          </h4>
          <div className="flex flex-col md:flex-row flex-wrap">
            {_.map(
              delve(productPage, 'fundInformationBlock.fieldsTable'),
              (row, idx) => (
                <TableProduct
                  data={data}
                  row={row}
                  idx={idx}
                  key={idx}
                  listIdx={[0, 1, 2]}
                  width="w-full md:w-1/2"
                  locale={locale}
                  product='private'
                />
              ),
            )}
          </div>
        </div>
        <div className="mb-[97px] md:mb-[150px]">
          <h4 className="mb-4">
            {delve(productPage, 'shareInformationBlock.title')}
          </h4>
          <div className="flex flex-row items-center mb-6">
            {_.map(options, (option, idx) => (
              <div
                key={idx}
                className="flex flex-col md:flex-row items-center w-full md:w-[300px]"
              >
                <Select {...option} />
              </div>
            ))}
          </div>
          <div className="flex flex-col md:flex-row flex-wrap mb-6">
            {_.map(
              delve(productPage, 'shareInformationBlock.fieldsTable'),
              (row, idx) => (
                <TableProduct
                  data={shareClass}
                  row={row}
                  idx={idx}
                  key={idx}
                  width="w-full md:w-1/2"
                  listIdx={[0, 1, 2]}
                  locale={locale}
                  product='private'
                />
              ),
            )}
          </div>
          <div>
            <div
              className={'prose comments'}
              dangerouslySetInnerHTML={sanitizedData(
                delve(shareClass, `attributes.${getLocaleVariable(locale, 'shareClassCommets')}`),
              )}
            />
          </div>
        </div>
        <div className="container mx-auto md:flex md:flex-row flex-wrap md:justify-left mt-[160px]">
          <p
            className="body-3 disclaimer text-muted-tag"
            dangerouslySetInnerHTML={sanitizedData(
              _.get(productPage, 'overviewRisk'),
            )}
          ></p>
        </div>
      </div>
    </LayoutProduct>
  )
}

export default PublicFundView
