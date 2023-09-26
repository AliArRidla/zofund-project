/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import { getSearchResults, getData } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'
import SearchView from './search-view'

const SearchController = ({ location, params }) => {
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const [query, setQuery] = useState({
    locale,
    search: result.query,
  })
  const [queryPage, setQueryPage] = useState({
    locale,
    slug: 'search',
    kind: 'collectionType',
    apiID: 'page',
  })
  const pageData = useQuery(
    [
      'pageSeach',
      queryPage,
    ],
    () => getData(queryPage),
  )

  const {
    data, isLoading, isError, status,
  } = useQuery(
    [
      'search',
      query,
    ],
    () => getSearchResults(query),
  )

  useEffect(() => {
    setQuery({
      locale,
      search: result.query,
    })
  }, [result.query, locale])

  useEffect(() => {
    setQueryPage((prevState) => ({
      ...prevState,
      locale,
    }))
  }, [locale])

  const viewProps = {
    isLoading,
    isPageLoading: pageData.isLoading,
    pageData: _.head(_.get(pageData, 'data.data')),
    data: data?.search,
    total: data?.total,
    isError,
    status,
    locale,
    queryWord: result.query,
  }
  return (
    <SearchView {...viewProps} />
  )
}

export default SearchController
