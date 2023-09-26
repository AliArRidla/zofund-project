/* eslint-disable no-unused-vars */

import React, { useState, useEffect } from 'react'
import _ from 'lodash'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import qs from 'qs'
import AuthService from '../../services/auth.service'
import UserService from '../../services/user.service'
import { getData } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'
import PrivateProductsView from './private-products-view'

const PrivateProductsController = (props) => {
  const { logout, getCurrentUser } = AuthService
  const { getPrivateFunds } = UserService
  const result = queryString.parse(props.location.search)
  const { locale } = getLocalizedParams(result)
  const { user } = getCurrentUser()
  const initialQuery = qs.stringify(
    {
      locale,
      pagination: {
        page: 1,
        pageSize: 10,
      },
      populate: ['deep', 'share_class_privates'],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )
  const [query, setQuery] = useState(initialQuery)

  const {
    data,
    isLoading,
    isError,
    status,
  } = useQuery(
    [
      'products',
      query,
    ],
    () => getPrivateFunds(query),
  )

  const onChangeAssetClass = (value) => {
    let newQuery = ''
    if (value.slug === 'all') {
      newQuery = initialQuery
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
          populate: ['*', 'share_class_privates'],
        },
        {
          encodeValuesOnly: true, // prettify URL
        },
      )
    }
    setQuery(newQuery)
  }

  const viewProps = {
    dataProducts: _.get(data, 'data.data'),
    isLoading,
    isError,
    status,
    logout,
    onChangeAssetClass,
  }

  return (
    <PrivateProductsView {...viewProps} />
  )
}

export default PrivateProductsController
