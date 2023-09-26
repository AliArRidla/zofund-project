import _ from 'lodash'
import React, { useState } from 'react'
import queryString from 'query-string'
import { useQuery } from 'react-query'
import { getData } from '../utils'
import { getLocalizedParams } from '../utils/localize'
import { BlockManager, Spinner } from '../components'

const NotFoundPage = ({ location }) => {
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const [query] = useState({
    locale,
    slug: 'no-found',
    kind: 'collectionType',
    apiID: 'page',
  })
  const {
    data, isLoading, isError,
  } = useQuery(
    [
      'NoFound',
      query,
    ],
    () => getData(query),
  )

  const blocks = _.get(data, 'data.[0].attributes.blocks')
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }

  if (isError) {
    return 'Error'
  }
  const viewProps = {
    blocks,
    notFound: true,
  }
  return (
    <div>
      <div className="flex flex-col items-center justify-center px-5">
        <BlockManager {...viewProps}/>
      </div>
    </div>

  )
}

export default NotFoundPage
