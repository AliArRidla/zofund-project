/* eslint-disable no-nested-ternary */
import React, { useState, useEffect } from 'react'
import _ from 'lodash'
import delve from 'dlv'
// import moment from 'moment/moment'
import { Pagination } from '..'
// import { getLastNavByYear } from '../../helpers/get-last-nav-by-year'
import { useLocale } from '../../hooks/use-locale'

const TableNav = ({
  data,
  dataProducts,
}) => {
  const [pageNumber, setPageNumber] = useState(0)
  const [fullData, setFullData] = useState([])
  const [filteredData, setFilteredData] = useState([])
  const locale = useLocale()
  const onHandleNextPage = (page) => {
    setPageNumber(page - 1)
  }

  useEffect(() => {
    if (data?.navs) {
      setFullData(data.navs)
    }
  }, [data])
  // useEffect(() => {
  //   const first = fullData.slice(pageNumber * 15, (pageNumber * 15) + 15)
  //   // setFilteredData(first)
  //   setFilteredData((prevState) => [...prevState, ...first])
  // }, [fullData, pageNumber])

  useEffect(() => {
    // console.log('Full Data:', fullData)
    const first = fullData.slice(pageNumber * 15, (pageNumber * 15) + 15)
    // console.log('Filtered Data (before update):', filteredData)
    setFilteredData((prevState) => {
      const newState = [...prevState, ...first]
      console.log('Filtered Data (after update):', newState)
      return newState
    })
  }, [fullData, pageNumber])

  if (!data || !dataProducts) return null
  return (
    <div className="flex flex-col mt-20">
      <div className="container overflow-x-auto">
        <div className="flex flex-col">
          <h4>{delve(dataProducts, 'netAssetValue.title')}</h4>
        </div>
      </div>
      <div className="container overflow-x-clip">
        <div className="py-2 inline-block min-w-full mb-[50px] md:mb-0">
          <div className="overflow-hidden">
            <table className="min-w-full">

              <thead className="table-header-group border-b-[2px] border-secondary pb-2">
                <tr>
                  {
                    dataProducts && dataProducts.netAssetValue && dataProducts.netAssetValue.fieldsTable
                      ? _.map(dataProducts.netAssetValue.fieldsTable.slice(0, 2), (row, idex, array) => {
                        const classRow = idex === 0 ? 'text-left px-2' : array.length === idex + 1 ? 'text-right px-0' : 'text-right pl-2'
                        return (
                          <th key={row.field} scope="col" className={`${classRow} ${locale.locale !== 'en' ? 'tag text-[12px]' : 'tag'} md:px-6 py-2 md:text-left`}>
                            {row.field}

                          </th>
                        )
                      }) : null
                  }
                </tr>
              </thead>

              <tbody className='table-row-group border-t-[3px] md:border-0 border-secondary pb-2'>
                {
                  _.map(filteredData, (row, idx) => (
                    <tr key={row.id} className={`py-4 md:py-0 border-b border-muted-medium flex table-row ${(idx % 2 === 0) ? 'bg-neutral-100' : 'bg-white'}`}>

                      <td className="text-[15px] text-text-primary font-light px-2 md:px-6 py-1 md:py-4 whitespace-nowrap uppercase md:normal-case !leading-6 text-left ">
                        {delve(row, 'attributes.navDate')}
                      </td>
                      {/* <td className="text-[15px] md:text-sm text-text-primary font-light pl-2 md:px-6 py-1 md:py-4 md:whitespace-nowrap !leading-6 text-left ">
                        {delve(row, 'attributes.navUnit')}
                      </td> */}
                      {/* <td className="text-[15px] md:text-sm text-text-primary font-light pl-2 md:px-6 py-1 md:py-4 md:whitespace-nowrap !leading-6 text-left ">
                        {_.isNaN(_.ceil(delve(row, 'attributes.navUnit') - getLastValue(getYear(delve(row, 'attributes.navDate'))), 2)) ? '' : `${_.ceil(delve(row, 'attributes.navUnit') - getLastValue(getYear(delve(row, 'attributes.navDate'))), 2)}%`}
                      </td> */}
                      <td className="text-[15px] md:text-sm text-text-primary font-light px-2 md:px-6 py-1 md:py-4 md:whitespace-nowrap !leading-6 text-left ">
                        {/* {_.ceil(delve(row, 'attributes.navUnit') - 100, 2)}% */}
                        {delve(row, 'attributes.navUnit')}
                      </td>
                    </tr>

                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
        <Pagination
          totalPages={Math.ceil(fullData.length / 15)}
          onHandleNextPage={onHandleNextPage}
          items={fullData.length}
          itemsPerPage={15}
          pageSelected={pageNumber}
          pageRangeDisplayed={1}
        />
      </div>
    </div>
  )
}

export default TableNav

// with lodash find the first value of the year
// const firstValue = _.find(objByYears[year], (o) => o.attributes.navUnit)
