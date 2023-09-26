/* eslint-disable no-unused-vars */
import React from 'react'
import _ from 'lodash'
import { navigate } from 'gatsby'
import {
  NoResults,
  Seo,
  BlockManager,
  Spinner,
} from '../../components'
import { useLocale } from '../../hooks/use-locale'
import { useGlobal } from '../../hooks/use-global'

const TeamView = ({
  data,
  isLoadingPage,
  isError,
  status,
}) => {
  const { locale } = useLocale()
  const { isLoading } = useGlobal()

  if (isLoading && isLoadingPage) {
    return <Spinner loading={isLoading && isLoadingPage} />
  }

  if (isError) {
    navigate(`/no-found?lang=${locale || 'en'}`)
  }

  return (
    <div>
      <Seo title={'Our Experts'} />
      <BlockManager blocks={data} />
    </div>
  )
}

export default TeamView
