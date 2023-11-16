import React, { useState, useEffect } from 'react'
import _ from 'lodash'
import delve from 'dlv'
import Select from '../select'

const Filters = ({
  data,
  onChangeShareClass,
  // onChangeDate,
  filterByMonths,
  global,
  subFundCode,
  periodSelected,
  performance,
}) => {
  const [options, setOptions] = useState([])

  useEffect(() => {
    const optionShareClass = _.reduce(data, (acc, share) => {
      acc.push({
        value: share.attributes.subFundCode,
        label: share.attributes.codeClassCurrency,
      })
      return acc
    }, [])
    console.log(subFundCode)

    const filteredOptions = optionShareClass.sort((a, b) => {
      // First, compare by codeClassCurrency
      if (a.value === subFundCode && b.value !== subFundCode) {
        return -1
      } if (a.value !== subFundCode && b.value === subFundCode) {
        return 1
      }
      // If codeClassCurrency is the same, compare by id
      return a.id - b.id
    })

    const select = [
      {
        // options: optionShareClass,
        options: filteredOptions,
        // placeholder: 'ALL',
        label: (performance ? delve(global, 'filterLabelShareClass') : delve(global, 'filterLabelAssetClass')),
        onChange: onChangeShareClass,
        selectedOption: subFundCode,
      },
      // {
      //   options: _.reduce(filterByMonths, (acc, month) => {
      //     acc.push({
      //       value: _.toString(month.numberOfMonths),
      //       label: month.label,
      //     })
      //     return acc
      //   }, []),
      //   // placeholder: 'ALL',
      //   label: delve(global, 'filterLabelPeriod'),
      //   onChange: onChangeDate,
      //   selectedOption: _.toString(periodSelected),
      // },
    ]
    setOptions(select)
  }, [filterByMonths, data, global, periodSelected, subFundCode])

  if (options.length === 0) return null

  return (
    <div>
      {filterByMonths && data && global
        && <div className='flex flex-col md:flex-row gap-4 justify-start'>
          {
            _.map(options, (option, idx) => (
              <div key={idx} className="w-auto text-left">
                <Select
                  isClearable={false}
                  selectedOption={option.selectedOption}
                  {...option}
                />
              </div>
            ))
          }

        </div>
      }
    </div>
  )
}

export default Filters
