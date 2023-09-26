import _ from 'lodash'
import React, { useEffect, useState } from 'react'
import getLocaleVariable from '../../../helpers/get-locale-key-value'
import { getLastNavValue } from '../../../utils'

const TableProducts = ({
  row,
  data,
  idx,
  width = 'w-1/2',
  listIdx = [0, 1],
  locale,
}) => {
  const getVarEn = _.get(data, `attributes.${_.camelCase(_.get(row, 'slug'))}`)
  const subFundCode = _.get(data, 'attributes.subFundCode')

  const [nav, setNav] = useState(undefined)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true

    const fetchData = async () => {
      try {
        const url = `/navs?filters[subFundCode][$eq]=${subFundCode}&fields=navUnit&sort[1]=navDate%3Adesc&pagination[pageSize]=1`
        const response = await getLastNavValue(url)

        if (mounted) {
          setNav(_.get(response, '[0].attributes.navUnit'))
          setIsLoading(false)
        }
      } catch (error) {
        console.error(error)
        setIsLoading(false)
      }
    }

    fetchData()

    return () => {
      mounted = false
    }
  }, [subFundCode])

  const getContent = () => {
    if (isLoading) {
      return 'Loading...'
    } if (_.get(row, 'slug') === 'nav') {
      return nav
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
