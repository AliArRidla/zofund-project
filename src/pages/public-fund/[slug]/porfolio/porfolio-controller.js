import _ from 'lodash'
import qs from 'qs'
import React from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import PorfolioView from './porfolio-view'
import { getProductbySlug } from '../../../../utils'
import { getLocalizedParams } from '../../../../utils/localize'

const PorfolioController = (props) => {
  const {
    location, slug, path,
  } = props
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const query = qs.stringify(
    {
      locale: 'en',
      filters: {
        slug: {
          $eq: slug,
        },
      },
      fields: [
        'name',
        'assetsClass',
        'fundType',
        'fundType_zh_cn',
        'fundType_zh_hant',
        'domicile',
        'slug',
        'name_zh_cn',
        'name_zh_hant',
        'domicile_zh_cn',
        'domicile_zh_hant',
      ],
      populate: {
        top_holdings: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
        region_allocations: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
        sector_allocations: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
        credit_exposures: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
      },
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const {
    data,
    isLoading,
    isError,
    status,
  } = useQuery(
    [
      'productByPorfolio',
      query,
    ],
    () => getProductbySlug(query),
  )

  const viewProps = {
    data: _.head(data?.product),
    isLoading,
    isError,
    status,
    slug,
    path,
    locale,
  }
  return (
    <PorfolioView {...viewProps} />
  )
}

export default PorfolioController
