import React from 'react'
import _ from 'lodash'
import { navigate } from 'gatsby'
import { useLocale } from '../../hooks/use-locale'
import {
  Seo,
  BlockManager,
  Spinner,

} from '../../components'

const PostsView = ({
  data,
  isLoading,
  isError,
}) => {
  const { locale } = useLocale()
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }

  if (_.isEmpty(data) || isError) {
    navigate(`/no-found?lang=${locale || 'en'}`)
  }

  return (
    <div>
      <Seo title={'Insights'} />
      <BlockManager blocks={data} />
    </div>
  )
}

export default PostsView
