import React from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import HomeView from './home-view'
import { getHome, getCompanyNews } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const HomeController = ({ location }) => {
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)

  const {
    data, isLoading, isError, status,
  } = useQuery(
    [
      'home',
      { locale },
    ],
    getHome,
  )

  const companyNews = useQuery(
    [
      'companyNewsHome',
      { locale },
      { page: 1 },
      { perPage: 4 },
    ],
    getCompanyNews,
  )

  const viewProps = {
    data: data?.home,
    companyNews: companyNews?.data,
    isLoadingCompanyNews: companyNews?.isLoading,
    isLoading,
    isError,
    status,
  }

  return (
    <HomeView {...viewProps} />
  )
}

export default HomeController
