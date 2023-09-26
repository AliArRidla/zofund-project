import _ from 'lodash'
import React, { useState, useEffect, useCallback } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import CompanyNewsView from './company-news-view'
import { getData, getCompanyNews } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const CompanyNewsController = ({ location }) => {
  const result = queryString.parse(location.search)
  const slug = location.pathname.replace(/\//g, '')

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
      'pageCompanyNews',
      query,
    ],
    () => getData(query),
  )

  const carrers = useQuery(
    [
      'companyNews',
      { locale },
      { page: 1 },
      { perPage: 100 },
    ],
    getCompanyNews,
  )

  useEffect(() => {
    setQuery((prevState) => ({
      ...prevState,
      slug,
      locale,
    }))
  }, [slug, locale])

  const getDataComplate = useCallback(({
    dataBlocks,
  }) => {
    const blocks = delve(dataBlocks, 'attributes.blocks')

    const companyNewsData = {
      id: _.floor(Math.random() * 1000),
      __component: 'block.accordion',
      data: delve(carrers, 'data.companyNews'),
    }
    blocks?.splice(1, 0, companyNewsData)

    return _.uniqBy(blocks, '__component')
  }, [data])

  const viewProps = {
    isLoading,
    data: getDataComplate({ dataBlocks: _.head(data?.data) }),
    isError,
    status,
  }
  return (
    <CompanyNewsView {...viewProps} />
  )
}

export default CompanyNewsController
