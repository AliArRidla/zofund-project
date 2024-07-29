/* eslint-disable no-unused-vars */
import React from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { format } from 'date-fns'
import { getLastNavByYear } from '../../helpers/get-last-nav-by-year'

const TableAnnual = ({ data, dataProducts }) => {
  if (!data && !dataProducts) return null
  const { objByYears, getLastValueByYear } = getLastNavByYear(data?.navs)

  const yearsFromAPI = Object.keys(objByYears)
  const maxAdditionalYears = 6
  const currentYear = new Date().getFullYear()
  const additionalYears = []

  for (let i = 0; i < maxAdditionalYears; i++) {
    const year = currentYear - i
    if (!yearsFromAPI.includes(year.toString())) {      
      additionalYears.push(year.toString())
    }    
  }

  // const yearToDelete = '2024'
  // const yearToDelete = format(new Date(), 'yyyy')

  // const allYears = [...additionalYears, ...yearsFromAPI]
  const allYears = [...yearsFromAPI, ...additionalYears]  
  // console.log("🚀 ~ TableAnnual ~ yearsFromAPI:", yearsFromAPI)
  // console.log("🚀 ~ TableAnnual ~ additionalYears:", additionalYears)
  // console.log("🚀 ~ TableAnnual ~ allYears:", allYears)
  // const filteredYears = allYears.filter((year) => year !== yearToDelete)
  // const filteredYearsAdditional = additionalYears.filter((year) => year !== yearToDelete)
  // console.log(filteredYearsAdditional)
  let yearsWithGrowthRate = 1
  const count = allYears.length - yearsWithGrowthRate
  allYears.sort((a, b) => b.localeCompare(a))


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
                  {allYears.map((year) => (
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
                                  && _.map(getLastValueByYear.reverse().slice(1), (row, index, array) => {
                                    // if (index === 0) {
                                    //   return null // Melewatkan perhitungan pertumbuhan tahunan untuk tahun saat ini (2023)
                                    // }

                                    const navUnitThisYear = delve(row, 'attributes.navUnit')
                                    const navUnitLastYear = delve(array[index - 1], 'attributes.navUnit', 0)

                                    // Jika navUnit tahun ini atau tahun lalu adalah 0, maka atur hasil pertumbuhan ke 0.
                                    if (navUnitThisYear === 0 || navUnitLastYear === 0) {
                                      return (
                                        <td
                                          key={row.id}
                                          className={'h-10 text-[15px] text-text-primary font-light pl-8 px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}
                                        >
                                          -
                                        </td>
                                      )
                                    }

                                    const growthRate = ((navUnitLastYear / navUnitThisYear) - 1) * 100
                                    if (!isNaN(growthRate)) {
                                      yearsWithGrowthRate++
                                    }

                                    return (
                                      <td
                                        key={row.id}
                                        className={'h-10 text-[15px] text-text-primary font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}
                                      >
                                        {/* {` ${navUnitLastYear} / ${navUnitThisYear} = ${growthRate.toFixed(2)}%`} */}
                                        {growthRate.toFixed(2)}%
                                      </td>
                                    )
                                  })}
                    {/* {console.log("🚀 ~ TableAnnual ~ yearsWithGrowthRate:", yearsWithGrowthRate)} */}
                  {allYears.slice(0, allYears.length - yearsWithGrowthRate).map((year, index) => (
                    <td
                      key={index}
                      className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}
                    >
    -
                    </td>
                  ))}                  
                  {allYears.length === 4 && (
                    <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
    -
                    </td>
                  )}

                  {allYears.length === 3 && (
                    <>
                      <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
      -
                      </td>
                      <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
      -
                      </td>
                    </>
                  )}

                  {allYears.length === 2 && (
                    <>
                      <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
    -
                      </td>
                      <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
    -
                      </td>
                    </>
                  )}

{yearsFromAPI.length === 0 && (
                    <>                      
                      <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
    -
                      </td>
                    </>
                  )}

{yearsFromAPI.length === 1 && (
                    <>                      
                      <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
    -
                      </td>
                    </>
                  )}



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
