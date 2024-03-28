import _ from 'lodash'
import React, { useState, useEffect } from 'react'
// import moment from 'moment/moment'
import { getColor } from '../../../helpers/get-color'
import RowLegend from '../row-chart'
import DoughnutChart from '../doughnut-chart'

const BlockChart = ({
  title,
  asOfDate,
  data,
  locale,
}) => {
  const [rows, setRows] = useState([])
  useEffect(() => {
    const listRows = _.reduce(data?.data, (result, item, index) => {
      console.log('ini dataya', data?.data)
      const snakeCaseLocale = _.snakeCase(locale)
      const localeWithoutZh = snakeCaseLocale.replace('zh_', '')
      let keyName
      if (localeWithoutZh === 'en') {
        keyName = 'name'
      } else if (localeWithoutZh === 'cn') {
        keyName = 'name_tc'
      } else if (localeWithoutZh === 'hant') {
        keyName = 'name_sc'
      } else {
        keyName = `name${localeWithoutZh}`
      }
      result.push({
        id: item.id,
        name: item.attributes[keyName],
        weighting: item.attributes.weighting,
        color: getColor(index),
        customCss: 'h-[40px] w-[40px]',

      })
      return result
    }, [])
    setRows(listRows)
  }, [data, locale])

  if (_.size(_.get(data, 'data')) === 0) {
    return null
  }
  // const date = (locale === 'en') ? asOfDate : moment(asOfDate).format('YYYY D MMM')
  return (
    <div className='py-[50px] md:pb-[100px] md:pt-[70px]'>
      <div>
        <h4 className='md:pb-2'>{title}</h4>
        <span className='date font-light leading-6 text-muted-tag'>{asOfDate}</span>
      </div>
      <div className='flex flex-col md:flex-row pt-[50px] md:pt-[100px] '>
        <div className='w-full md:w-1/2 flex flex-row justify-center'>
          <DoughnutChart
            dataChart={_.orderBy(rows, ['weighting'], ['desc'])}
          />
        </div>
        <div className='w-full md:w-1/2 mt-10 md:mt-0'>

          {
            data && _.map(_.orderBy(rows, ['weighting'], ['desc']), (item, index) => (
              <RowLegend
                item={item}
                index={index}
                key={index}
                color={getColor(index)}
                customCss={'h-[40px] w-[40px]'}
              />

            ))
          }
        </div>
      </div>
    </div>
  )
}

export default BlockChart
