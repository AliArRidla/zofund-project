/* eslint-disable no-unused-vars */
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import delve from 'dlv'
import queryString from 'query-string'
import NavView from './nav-view'
import UserService from '../../services/user.service'
import { getLocalizedParams } from '../../utils/localize'

const NavController = ({ location }) => {
  const { getNAVByProduct } = UserService
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const [query, setQuery] = useState({
    locale,
    id: delve(result, 'id'),
  })

  const {
    data, isLoading, isError,
  } = useQuery(
    [
      'nav',
      query,
    ],
    () => getNAVByProduct(query),
  )

  const viewProps = {
    data: delve(data, 'data.data'),
    isLoading,
    isError,
  }
  return (
    <NavView {...viewProps} />
  )
}

export default NavController
