import _ from 'lodash'
import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import PageView from './page-view'
import { getData } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const PageController = ({ location, params }) => {
  const result = queryString.parse(location.search)
  const slug = delve(params, '*slug')

  const { locale } = getLocalizedParams(result)
  const [query, setQuery] = useState({
    locale,
    slug,
    kind: 'collectionType',
    apiID: 'page',
  })
  const {
    data, isLoading, isError, status,
  } = useQuery(
    [
      'page',
      query,
    ],
    () => getData(query),
  )

  useEffect(() => {
    setQuery((prevState) => ({
      ...prevState,
      locale,
      slug,
    }))
  }, [slug, locale])

  const viewProps = {
    isLoading,
    data: _.head(data?.data),
    isError,
    status,
    location,
  }
  return (
    <PageView {...viewProps} />
  )
}

export default PageController
