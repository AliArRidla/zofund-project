/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React, { useEffect } from 'react'
import qs from 'qs'
import { navigate } from 'gatsby'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import AuthService from '../../../../services/auth.service'
import UserService from '../../../../services/user.service'
import PrivateProductView from './private-fund-view'

import { getLocalizedParams } from '../../../../utils/localize'

const PrivateProductController = (props) => {
  const { location, path, slug } = props
  const { getCurrentUser } = AuthService
  const { getPrivateFundBySlug } = UserService
  const uri = _.head(path.split(':'))
  const { user } = getCurrentUser()
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const query = qs.stringify(
    {
      filters: {
        slug: {
          $eq: slug,
        },
      },
      populate: ['*', 'share_class_privates'],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const {
    data, isLoading, isError, status,
  } = useQuery(
    ['privateProductBySlug', query],
    () => getPrivateFundBySlug(query),
  )

  // useEffect(() => {
  //   navigate(`/dashboard/private-fund/${slug}/overview/?lang=${locale}`)
  // }, [locale])

  const viewProps = {
    data: _.head(_.get(data, 'data.data')),
    isLoading,
    isError,
    status,
    slug,
    path,
    locale,
    uri,
  }
  return <PrivateProductView {...viewProps} />
}

export default PrivateProductController
