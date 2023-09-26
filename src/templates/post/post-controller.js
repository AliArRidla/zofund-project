import React from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import PostView from './post-view'
import { getLocalizedParams } from '../../utils/localize'
import { getArticle } from '../../utils'

const PostController = ({ location, params }) => {
  const result = queryString.parse(location.search)
  const slug = delve(params, '*slug')
  const { locale } = getLocalizedParams(result)

  const {
    data, isLoading, isError, status,
  } = useQuery(
    [
      'post',
      { locale },
      { slug },
    ],
    getArticle,
  )

  const viewProps = {
    data: data?.article,
    related: data?.related,
    isLoading,
    isError,
    status,
  }
  return (
    <PostView {...viewProps} />
  )
}

export default PostController
