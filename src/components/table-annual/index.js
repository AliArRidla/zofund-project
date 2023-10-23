/* eslint-disable no-unused-vars */
import React from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { getLastNavByYear } from '../../helpers/get-last-nav-by-year'

const TableAnnual = ({ data, dataProducts }) => {
  if (!data && !dataProducts) return null
  const { objByYears, getLastValueByYear } = getLastNavByYear(data?.navs)

  const yearsFromAPI = Object.keys(objByYears)
  const maxAdditionalYears = 6
  // console.log(yearsFromAPI)
  const currentYear = new Date().getFullYear()
  const additionalYears = []
  for (let i = 0; i < maxAdditionalYears; i++) {
    const year = currentYear - i
    if (!yearsFromAPI.includes(year.toString())) {
      additionalYears.push(year.toString())
    }
  }
  // if (yearsFromAPI <= 5) {
  //   additionalYears = ['2022', '2021', '2020', '2019', '2018']
  // } if else(yearsFromAPI <= 4) {
  //   additionalYears = ['2021', '2020', '2019', '2018']
  // }if else(yearsFromAPI <= 3) {
  //   additionalYears = ['2020', '2019', '2018']
  // }else if(yearsFromAPI <= 2){
  //   additionalYears = ['2019', '2018']
  // } else{
  //   additionalYears = ['2018']
  // }
  const yearToDelete = '2023'

  // const allYears = [...additionalYears, ...yearsFromAPI]
  const allYears = [...yearsFromAPI, ...additionalYears]
  const filteredYears = allYears.filter((year) => year !== yearToDelete)
  filteredYears.sort((a, b) => b.localeCompare(a))
  function calculateResult(firstYear, secondYear) {
    let hasil
    if (secondYear === undefined) {
      hasil = firstYear
      return hasil
    }
    hasil = (((firstYear / secondYear) - 1) * 100).toFixed(2)
    return hasil
  }

  return (
    <div className="flex flex-col mt-20">
      <div className="container overflow-x-auto">
        <div className="flex flex-col">
          <h4>{delve(dataProducts, 'annualReturn.title')}</h4>
        </div>
        <div className="py-2 inline-block min-w-full md:pt-8">
          <div className="overflow-hidden">
            <table className="w-full flex flex-row md:table">
              <thead className="md:table-header-group md:border-b-4 border-secondary pb-2 w-1/2 md:w-full">
                <tr className=" flex md:table-row flex-col [&>*:nth-child(even)]:bg-white [&>*:nth-child(odd)]:bg-neutral-100 md:[&>*:nth-child(odd)]:bg-white " >
                  {/* {console.log(objByYears)} */}
                  {/* {objByYears && _.map(Object.keys(objByYears), (row) => (
                    <th
                      key={row}
                      scope="col"
                      className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left ">
                      {row}
                    </th>
                  ))} */}
                  {filteredYears.map((year) => (
                    <th
                      key={year}
                      scope="col"
                      className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                    >
                      {year}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody
                className=" md:table-row-group md:border-0 border-secondary pb-2 w-1/2 md:w-full">
                <tr className="flex flex-col [&>*:nth-child(even)]:bg-white [&>*:nth-child(odd)]:bg-neutral-100 md:bg-primary-text md:[&>*:nth-child(even)]:bg-neutral-100 md:table-row md:py-4 md:py-0 md:border-b" >
                  {getLastValueByYear
                        && _.map(getLastValueByYear.reverse().slice(1), (row, index, array) => (
                          <td
                            key={row.id}
                            className={'h-10 text-[15px] text-text-primary font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}
                          >
                            {/* {delve(row, 'attributes.navUnit')}% */}
                            {index === 1 ? (
                              `${calculateResult(
                                delve(row, 'attributes.navUnit'),
                                delve(array[1] || 0, 'attributes.navUnit'),
                              )}%`
                            ) : `${calculateResult(
                              delve(row, 'attributes.navUnit'),
                              delve(array[array.length - 1] || 0, 'attributes.navUnit'),
                              // 0,
                            )}%`}
                          </td>
                        ))}

                  {additionalYears.map((year, index) => (
                    <td
                      key={index}
                      className={'h-10 text-[15px] text-text-primary font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}
                    >
                      0.00%
                    </td>
                  ))}

                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TableAnnual
