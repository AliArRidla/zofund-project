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
        'fundType_sc',
        'fundType_tc',
        'domicile',
        'slug',
        'name_sc',
        'name_tc',
        'domicile_sc',
        'domicile_tc',
      ],
      populate: {
        top_holdings: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
        },
        region_allocations: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
        },
        sector_allocations: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
        },
        credit_exposures: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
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
