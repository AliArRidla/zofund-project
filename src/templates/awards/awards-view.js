/* eslint-disable no-unused-vars */
import React from 'react'
import {
  NoResults,
  Seo,
  BlockManager,
  Spinner,
} from '../../components'

const AwardsView = ({
  data,
  isLoading,
  isError,
  status,
}) => {
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }

  return (
    <div>
      <Seo title={'News'} />
      {/* <NoResults status={status} length={data?.length} /> */}
      <BlockManager blocks={data} />
    </div>
  )
}

export default AwardsView
