import _ from 'lodash'
import React, { useState, useEffect, useCallback } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import CareersView from './careers-view'
import { getData, getCareers } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const CareersController = ({ location }) => {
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
      'pageCarreers',
      query,
    ],
    () => getData(query),
  )

  const carrers = useQuery(
    [
      'careers',
      { locale },
      { page: 1 },
      { perPage: 10 },
    ],
    getCareers,
  )

  useEffect(() => {
    setQuery((prevState) => ({
      ...prevState,
      locale,
      slug,
    }))
  }, [slug, locale])

  const getDataComplate = useCallback(({
    dataBlocks,
  }) => {
    const blocks = delve(dataBlocks, 'attributes.blocks')

    const carrersData = {
      id: _.floor(Math.random() * 1000),
      __component: 'block.careers',
      data: delve(carrers, 'data.articles'),
    }
    blocks?.splice(1, 0, carrersData)

    return _.uniqBy(blocks, '__component')
  }, [data])

  const viewProps = {
    isLoading,
    data: getDataComplate({ dataBlocks: _.head(data?.data) }),
    isError,
    status,
  }
  return (
    <CareersView {...viewProps} />
  )
}

export default CareersController
