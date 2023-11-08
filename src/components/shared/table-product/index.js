import _ from 'lodash'
import React, { useEffect, useState } from 'react'
import getLocaleVariable from '../../../helpers/get-locale-key-value'
import { getLastNavValue } from '../../../utils'
import UserService from '../../../services/user.service'

const TableProducts = ({
  row,
  data,
  idx,
  width = 'w-1/2',
  listIdx = [0, 1],
  locale,
  status,
  product,
}) => {
  const getVarEn = _.get(data, `attributes.${_.camelCase(_.get(row, 'slug'))}`)
  const subFundCode = _.get(data, 'attributes.subFundCode')
  const getDividend = _.get(data, 'attributes.share_class_privates.data')
  const getDividendPublic = _.get(data, 'attributes.share_classes.data')
  const { getNAVByProduct } = UserService
  const [deviden, setDividen] = useState(undefined)
  const [nav, setNav] = useState(undefined)
  const [latestDate, setLatestDate] = useState(undefined)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const getDivide = (value) => {
      if (status === '/dashboard/private-fund/') {
        const dataToFilter = getDividend
        _.filter(dataToFilter, (share) => {
          if (value === share.attributes.subFundCode && _.get(row, 'slug') === 'dividend') {
            if (locale === 'en') {
              setDividen(share.attributes.dividendPolicy)
            } else if (locale === 'zh-Hant') {
              setDividen(share.attributes.dividendPolicy_zh_hant)
            } else {
              setDividen(share.attributes.dividendPolicy_zh_cn)
            }
          }
        })
      } else {
        const dataToFilter = getDividendPublic
        _.filter(dataToFilter, (share) => {
          if (value === share.attributes.subFundCode && _.get(row, 'slug') === 'dividend') {
            if (locale === 'en') {
              setDividen(share.attributes.dividendPolicy)
            } else if (locale === 'zh-Hant') {
              setDividen(share.attributes.dividendPolicy_zh_hant)
            } else {
              setDividen(share.attributes.dividendPolicy_zh_cn)
            }
          }
        })
      }
    }
    const fetchData = async () => {
      // console.log(nav)
      // console.log(status)
      // console.log(product)
      try {
        if (status === '/dashboard/private-fund/') {
          const url = `filters[subFundCode][$eq]=${subFundCode}&fields=navUnit,navDate&sort[1]=navDate%3Adesc&pagination[pageSize]=1`
          const navData = await getNAVByProduct(url)

          if (mounted) {
            setNav(_.get(navData.navs, '[0].attributes.navUnit'))
            setLatestDate(_.get(navData.navs, '[0].attributes.navDate'))
            setIsLoading(false)
          }
        }

        if (product === 'private') {
          const url = `filters[subFundCode][$eq]=${subFundCode}&fields=navUnit,navDate&sort[1]=navDate%3Adesc&pagination[pageSize]=1`
          const navData = await getNAVByProduct(url)

          if (mounted) {
            setNav(_.get(navData.navs, '[0].attributes.navUnit'))
            setLatestDate(_.get(navData.navs, '[0].attributes.navDate'))
            setIsLoading(false)
          }
        }

        if (status !== '/dashboard/private-fund/' && product !== 'private') {
          const url = `/navs?filters[subFundCode][$eq]=${subFundCode}&fields=navUnit,navDate&sort[1]=navDate%3Adesc&pagination[pageSize]=1`
          const response = await getLastNavValue(url)

          if (mounted) {
            setNav(_.get(response, '[0].attributes.navUnit'))
            setLatestDate(_.get(response, '[0].attributes.navDate'))
            setIsLoading(false)
          }
        }

        if (product === 'public') {
          const url = `/navs?filters[subFundCode][$eq]=${subFundCode}&fields=navUnit,navDate&sort[1]=navDate%3Adesc&pagination[pageSize]=1`
          const response = await getLastNavValue(url)

          if (mounted) {
            setNav(_.get(response, '[0].attributes.navUnit'))
            setLatestDate(_.get(response, '[0].attributes.navDate'))
            setIsLoading(false)
          }
        }
      } catch (error) {
        setIsLoading(true)
      }
    }
    fetchData()
    getDivide(subFundCode)
    return () => {
      mounted = false
    }
  }, [subFundCode, locale])

  const getContent = () => {
    if (isLoading) {
      return 'Loading...'
    } if (_.get(row, 'slug') === 'nav') {
      return nav
    } if (_.get(row, 'slug') === 'dividend') {
      return deviden
    } if (_.get(row, 'slug') === 'nav-date') {
      return latestDate
    }

    return _.get(
      data,
      `attributes.${getLocaleVariable(
        locale,
        _.camelCase(_.get(row, 'slug')),
      )}`,
      getVarEn,
    )
  }

  return (
    <div className={`${width} flex flex-row`}>
      <div
        className={`w-[300px] border-muted-medium text-[15px] font-light leading-6 text-text-primary bg-muted-light border-b p-2.5 ${
          _.includes(listIdx, idx) && 'md:border-t'
        } ${_.includes([0], idx) && 'border-t'}`}
      >
        {_.get(row, 'field')}
      </div>
      <div
        className={`w-full border-muted-medium text-[15px] font-light leading-6 text-text-primary border-b p-2.5 ${
          _.includes(listIdx, idx) && 'md:border-t'
        } ${_.includes([0], idx) && 'border-t'}`}
      >
        {getContent()}
      </div>
    </div>
  )
}

export default TableProducts
