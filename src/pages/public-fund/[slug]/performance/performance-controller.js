/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable no-unused-vars */
import _ from 'lodash'
import moment from 'moment'
import React, {
  useState,
  useEffect,
} from 'react'
import qs from 'qs'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import PerformanceView from './performance-view'
import { getProductbySlug, getNavbySubFundCode } from '../../../../utils'
import { getLocalizedParams } from '../../../../utils/localize'

const PerformanceController = (props) => {
  const {
    location, slug, path,
  } = props
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  const [subFundCode, setSubFundCode] = useState(null)
  const [newDate, setNewDate] = useState(null)
  const [periodSelected, setPeriodSelected] = useState(0)
  const [queryNav, setQueryNav] = useState(null)
  const query = qs.stringify(
    {
      locale,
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
    data,
    isLoading,
    isError,
    status,
  } = useQuery(
    [
      'productBySlug',
      query,
    ],
    () => getProductbySlug(query),

  )
  const {
    data: dataPerformance,
    isLoading: isLoadingPerformance,
    isError: isErrorPerformance,
    status: statusPerformance,
  } = useQuery(
    [
      'navBySubFundCode',
      queryNav,
    ],
    getNavbySubFundCode,
  )

  const onChangeShareClass = (e) => {
    setSubFundCode(e.value)
  }
  const onChangeDate = (e) => {
    const value = _.toNumber(e.value)
    setPeriodSelected(value)
    if (value === 0) {
      setNewDate(_.head(data?.product)?.attributes.launchDate)
    } else {
      const date = moment().subtract(value, 'months').format('YYYY-MM-DD')
      setNewDate(date)
    }
  }

  useEffect(() => {
    // console.log(subFundCode)
    // console.log(newDate)
    if (!subFundCode || !newDate) return
    const queryPerformace = qs.stringify(
      {
        filters: {
          subFundCode: {
            $eq: subFundCode,
          },
          navDate: {
            $gte: newDate,
          },
        },
        fields: ['navUnit', 'navDate'],
        pagination: {
          pageSize: 10000,
        },
        sort: ['navDate:desc'],
      },
      {
        encodeValuesOnly: true, // prettify URL
      },
    )
    setQueryNav(queryPerformace)
  }, [subFundCode, newDate])

  useEffect(() => {
    const product = _.head(_.get(data, 'product'))?.attributes

    if (!product) return
    setSubFundCode(_.head(
      _.filter(_.get(product, 'share_classes.data'), { attributes: { codeClassCurrency: _.get(product, 'codeClassCurrency') } }),
    )?.attributes.subFundCode)
    setNewDate(product.launchDate)
    setPeriodSelected(0)
  }, [data])

  const viewProps = {
    data: _.head(_.get(data, 'product')),
    isLoading: isLoading && isLoadingPerformance,
    isError: isError || isErrorPerformance,
    // status,
    dataPerformance,
    subFundCode,
    periodSelected,
    slug,
    path,
    onChangeShareClass,
    onChangeDate,
  }

  return (
    <PerformanceView {...viewProps} />
  )
}

export default PerformanceController
