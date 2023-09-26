import React from 'react'
import _ from 'lodash'

const RowLegend = ({
  item,
  index,
  customCss,
  color,
}) => (
  <div
    className={`${index % 2 === 0 ? 'bg-muted-light' : 'bg-white'} flex flex-row h-[40px] max-w-[500px] w-full`}>
    <div
      style={{
        backgroundColor: color,
      }}
      className={customCss}>
    </div>
    <div className='h-[40px] w-full px-3 flex flex-row justify-between items-center'>
      <p className='body-text-com text-[15px]'>{_.get(item, 'name')}</p>
      <p className='body-text-com text-[15px]' >{_.get(item, 'weighting')}%</p>
    </div>
  </div>
)

export default RowLegend
