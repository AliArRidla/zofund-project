/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React, { useState, useEffect, useCallback } from 'react'
import delve from 'dlv'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import PostsView from './posts-view'
import {
  getData, getArticles, getTags, getAssets,
} from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const PostsController = ({ location }) => {
  const result = queryString.parse(location.search)
  const slug = location.pathname.replace(/\//g, '')
  const { locale } = getLocalizedParams(result)
  const [pageNumber, setPageNumber] = useState(1)
  const [perPage, setPerPage] = useState(5)
  const [tag, setTag] = useState(null)
  const [assetClass, setAssetClass] = useState(null)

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

  const tagsQuery = useQuery(
    [
      'tags',
      { locale },
    ],
    getTags,
  )

  const assetsQuery = useQuery(
    [
      'assets-classes',
      { locale },
    ],
    getAssets,
  )

  const insights = useQuery(
    [
      'posts',
      { locale },
      { page: pageNumber },
      { perPage },
      { tag },
      { assetClass },
    ],
    getArticles,
  )
  const lastPage = Math.ceil(data?.count / perPage) || 1

  const onHandleNextPage = (page) => {
    setPageNumber(page)
  }

  // assets
  const onChangeAssetClass = (asset) => {
    if (!_.isEmpty(asset)) {
      setAssetClass(asset.value)
    } else {
      setAssetClass(null)
    }
  }

  // tags
  const onChangeTopic = (topic) => {
    if (!_.isEmpty(topic)) {
      setTag(topic.value)
    } else {
      setTag(null)
    }
  }

  const getDataComplate = useCallback(({
    dataBlocks,
  }) => {
    const blocks = delve(dataBlocks, 'attributes.blocks')
    const headerBlock = {
      ..._.head(_.filter(blocks, { __component: 'block.header' })),
      filterTags: delve(tagsQuery, 'data.tags', []),
      filterAssets: delve(assetsQuery, 'data.assets', []),
      onChangeAssetClass,
      onChangeTopic,
      assetClass,
      tag,
    }
    const insightsData = {
      id: _.floor(Math.random() * 1000),
      __component: 'block.insights',
      insights: delve(insights, 'data.articles'),
      pagination: delve(insights, 'data.pagination'),
      pageNumber,
      onHandleNextPage,
      tags: delve(tagsQuery, 'data.tags'),
      assets: delve(assetsQuery, 'data.assets'),
    }
    // console.log('insight data', insightsData)
    blocks?.splice(1, 0, insightsData)
    blocks?.splice(0, 1, headerBlock)
    return _.uniqBy(blocks, '__component')
  }, [data, insights, tagsQuery, locale, tag, assetsQuery, assetClass])

  useEffect(() => {
    setQuery((prev) => ({
      ...prev,
      locale,
    }))
  }, [locale])

  const viewProps = {
    data: getDataComplate({ dataBlocks: _.head(data?.data) }),
    lastPage,
    isLoading: isLoading && insights.isLoading,
    isError,
    status,
  }

  return (
    <PostsView {...viewProps} />
  )
}

export default PostsController
