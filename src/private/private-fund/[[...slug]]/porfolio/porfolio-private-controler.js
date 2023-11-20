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
        top_holding_privates: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
        },
        region_allocation_privates: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
        },
        sector_allocation_privates: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
        },
        credit_exposure_privates: {
          fields: ['name', 'weighting', 'name_sc', 'name_tc'],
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
