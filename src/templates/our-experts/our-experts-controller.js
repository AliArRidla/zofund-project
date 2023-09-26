/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React, { useState, useCallback, useEffect } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import TeamView from './our-experts-view'
import { getData, getTeams } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const TeamController = ({ location }) => {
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

  const teams = useQuery(
    [
      'team',
      { locale },
      { page: pageNumber },
      { perPage },
    ],
    getTeams,
  )
  const lastPage = Math.ceil(data?.count / perPage) || 1

  const handelOnClick = () => {
    setPageNumber((prevState) => prevState + 1)
  }

  useEffect(() => {
    setQuery((prevState) => ({
      ...prevState,
      locale,
    }))
  }, [locale])

  const getDataComplate = useCallback(({
    dataBlocks,
  }) => {
    const blocks = delve(dataBlocks, 'attributes.blocks')

    const insightsData = {
      id: _.floor(Math.random() * 1000),
      __component: 'block.team',
      teams: delve(teams, 'data.teams'),
      onClick: handelOnClick,
    }
    blocks?.splice(1, 0, insightsData)

    return _.uniqBy(blocks, '__component')
  }, [data, teams, locale])

  const viewProps = {
    data: getDataComplate({ dataBlocks: _.head(data?.data) }),
    lastPage,
    isLoadingPage: isLoading && teams.isLoading,
    isError,
    status,
    locale,
  }

  return (
    <TeamView {...viewProps} />
  )
}

export default TeamController
