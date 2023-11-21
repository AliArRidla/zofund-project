import _ from 'lodash'
import React from 'react'
import qs from 'qs'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import PublicFundView from './products-view'
import { getProductbySlug } from '../../../../utils'
import { getLocalizedParams } from '../../../../utils/localize'

const PublicFundController = (props) => {
  const { location, slug, path } = props
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const query = qs.stringify(
    {
      filters: {
        slug: {
          $eq: slug,
        },
      },
      // populate: ['*', 'share_classes'],
      populate: ['share_classes'],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const {
    data, isLoading, isError, status,
  } = useQuery(
    ['productBySlug', query],
    () => getProductbySlug(query),
  )

  // useEffect(() => {
  //   navigate(`/public-fund/${slug}/overview?lang=${locale}`)
  // }, [locale])

  const viewProps = {
    data: _.head(data?.product),
    isLoading,
    isError,
    status,
    slug,
    path,
    locale,
  }
  return <PublicFundView {...viewProps} />
}

export default PublicFundController
