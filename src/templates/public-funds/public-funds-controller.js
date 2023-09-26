/* eslint-disable no-unused-vars */
import _ from 'lodash'
import delve from 'dlv'
import React, { useState, useEffect } from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import qs from 'qs'
import PublicFundsView from './public-funds-view'
import { getData, getProducts } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const PublicFundsController = ({ location }) => {
  const result = queryString.parse(location.search)

  const { locale } = getLocalizedParams(result)
  const initialQuery = qs.stringify(
    {
      locale,
      pagination: {
        page: 1,
        pageSize: 10,
      },
      populate: ['*', 'share_classes'],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )
  const [query, setQuery] = useState(initialQuery)
  const [queryNav, setQueryNav] = useState(null)
  const {
    data,
    isLoading,
    // isError,
    // status,
  } = useQuery(['productsList', query], () => getProducts(query))

  const {
    data: dataPage,
    isLoading: isLoadingPage,
    isError: isErrorPage,
    status: statusPage,
  } = useQuery(
    [
      'pageClousure',
      {
        locale,
        slug: 'general-disclosures',
        kind: 'collectionType',
        apiID: 'page',
      },
    ],
    () => getData({
      locale,
      slug: 'general-disclosures',
      kind: 'collectionType',
      apiID: 'page',
    }),
  )

  const onChangeAssetClass = (value) => {
    let newQuery = ''
    if (value.slug === 'all') {
      newQuery = qs.stringify(
        {
          locale,
          pagination: {
            page: 1,
            pageSize: 10,
          },
          populate: ['*', 'share_classes'],
        },
        {
          encodeValuesOnly: true, // prettify URL
        },
      )
    } else {
      newQuery = qs.stringify(
        {
          locale,
          pagination: {
            page: 1,
            pageSize: 10,
          },
          filters: {
            $or: [
              {
                assetsClass: {
                  $eq: value.slug,
                },
              },
              {
                assetsClass_zh_cn: {
                  $eq: value.slug,
                },
              },
              {
                assetsClass_zh_hant: {
                  $eq: value.slug,
                },
              },
            ],
          },
          populate: ['*', 'share_classes'],
        },
        {
          encodeValuesOnly: true, // prettify URL
        },
      )
    }
    setQuery(newQuery)
  }

  useEffect(() => {
    // console.log('data', data?.products)

    const subFundCode = _.map(data?.products, (item) => item.subFundCode)
  }, [data])

  const viewProps = {
    isLoading: isLoadingPage && isLoading,
    data: _.head(dataPage?.data),
    dataProducts: data?.products,
    isErrorPage,
    statusPage,
    locale,
    onChangeAssetClass,
  }
  return <PublicFundsView {...viewProps} />
}

export default PublicFundsController
