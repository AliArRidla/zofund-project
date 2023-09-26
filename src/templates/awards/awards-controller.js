/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React, { useState, useCallback, useEffect } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import AwardsView from './awards-view'
import { getData, getAwards } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const AwardsController = ({ location }) => {
  const result = queryString.parse(location.search)
  const slug = location.pathname.replace(/\//g, '')
  const { locale } = getLocalizedParams(result)
  const [pageNumber, setPageNumber] = useState(1)
  const [perPage, setPerPage] = useState(8)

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

  const adwards = useQuery(
    [
      'awards',
      { locale },
      { page: pageNumber },
      { perPage },
    ],
    getAwards,
  )
  const lastPage = Math.ceil(data?.count / perPage) || 1

  // const handelOnClick = (item) => {
  //   setPageNumber((prevState) => prevState + 1)
  // }

  const getDataComplate = useCallback(({
    dataBlocks,
  }) => {
    const blocks = delve(dataBlocks, 'attributes.blocks')

    const adwardsData = {
      id: _.floor(Math.random() * 1000),
      __component: 'block.awards',
      awards: delve(adwards, 'data.awards'),
      // onClick: handelOnClick,
    }
    blocks?.splice(1, 0, adwardsData)

    return _.uniqBy(blocks, '__component')
  }, [data, adwards])

  useEffect(() => {
    setQuery((prevState) => ({
      ...prevState,
      locale,
    }))
  }, [locale])

  const viewProps = {
    data: getDataComplate({ dataBlocks: _.head(data?.data) }),
    lastPage,
    isLoading: isLoading && adwards.isLoading,
    isError,
    status,
  }

  return (
    <AwardsView {...viewProps} />
  )
}

export default AwardsController
