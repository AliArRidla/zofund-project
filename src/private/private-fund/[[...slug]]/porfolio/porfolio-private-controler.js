import _ from 'lodash'
import qs from 'qs'
import React from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import AuthService from '../../../../services/auth.service'
import UserService from '../../../../services/user.service'
import PorfolioPrivateView from './porfolio-private-view'
import { getLocalizedParams } from '../../../../utils/localize'

const PorfolioPrivateController = (props) => {
  const { location, slug, path } = props
  const uri = _.head(path.split(':'))
  const { getCurrentUser } = AuthService
  const { getPrivateFundBySlug } = UserService

  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const query = qs.stringify(
    {
      locale: 'en',
      filters: {
        slug: {
          $eq: slug,
        },
        users_permissions_users: {
          id: {
            $eq: _.get(getCurrentUser(), 'id'),
          },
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
        top_holding_privates: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
        region_allocation_privates: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
        sector_allocation_privates: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
        credit_exposure_privates: {
          fields: ['name', 'weighting', 'name_zh_cn', 'name_zh_hant'],
        },
      },
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const {
    data, isLoading, isError, status,
  } = useQuery(
    ['productByPorfolio', query],
    () => getPrivateFundBySlug(query),
  )
  // useEffect(() => {
  //   navigate(`/dashboard/private-fund/${slug}/porfolio?lang=${locale}`)
  // }, [locale])

  const viewProps = {
    data: _.head(_.get(data, 'data.data')),
    isLoading,
    isError,
    status,
    slug,
    path,
    locale,
    uri,
  }
  return <PorfolioPrivateView {...viewProps} />
}

export default PorfolioPrivateController
