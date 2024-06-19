/* eslint-disable no-unused-vars */
import React from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { getLastNavForLatestMonth ,getLastNavForLastYear, getLastNavByYear, getLastNavForPeriod, getNavForPeriod, getLastNavForOneMonth, getLastNavForThreeMonths, getLastNavForSixMonths, getLastNavForOneYear } from '../../helpers/get-last-nav-by-year'

const TableHistorical = ({data, dataProducts}) => {
  if (!data && !dataProducts) return null

  const { getLastValueByYear} = getLastNavByYear(data?.navs)    
  const latestMonthNav = getLastNavForLatestMonth(data?.navs)
  const oneMonths = getLastNavForOneMonth(data?.navs)
  const threeMonths = getLastNavForThreeMonths(data?.navs)  
  const sixMonths = getLastNavForSixMonths(data?.navs)  
  const lastNavValues = getLastNavForPeriod(data?.navs, 12)
  const lastYearNav = getLastNavForLastYear(data?.navs);
  const oneYear = getLastNavForOneYear(data?.navs)
  const threeYear = getLastNavForOneYear(data?.navs)
  const fiveYear = getLastNavForOneYear(data?.navs)
  
  
  
  // console.log("🚀 ~ TableHistorical ~ navUnits:", threeMonths)
  // console.log("🚀 ~ TableHistorical ~ getLastValueByYear:", getLastValueByYear)
  
  // const { latestDateRight } = getLastMonthNav(data?.navs)      
  // console.log("🚀 ~ TableHistorical ~ lastMonthDate:", latestDateRight)
  // bulan ini(Juni 11) = 105.62
  // bulan lalu(mei 31) = 105.36
  console.log("🚀 ~ TableHistorical ~ oneMonths:", oneMonths)
  // tiga bulan(mar 28) = 103.9
  console.log("🚀 ~ TableHistorical ~ threeMonths:", threeMonths)
  // enam bulan(dec 29) = 101.36
  console.log("🚀 ~ TableHistorical ~ sixMonths:", sixMonths)
  // 1 tahun (dec last NAV)
  console.log("🚀 ~ TableHistorical ~ lastYearNav:", lastYearNav)

  console.log("🚀 ~ TableHistorical ~ oneYear:", oneYear)


  // checklist
  // since inception aman
  // ytd 
  // - 1 bulan aman
  // - 3 bulan aman
  // - 6 bulan aman
    
    return (
        <div className="flex flex-col mt-20">
          <div className="container overflow-x-auto">
            <div className="flex flex-col">
              {/* <h4>{delve(dataProducts, 'annualReturn.title')}</h4> */}
              <h4>Table Historical (%)</h4> 
              <p className='tag text-text-tag font-normal text-[10px] tracking-[0px] text-[#454545]'>AS OF 05/24/2024</p>
            </div>
            <div className="py-2 inline-block min-w-full md:pt-8">
              <div className="overflow-hidden">
                <table className="w-full flex flex-row md:table">
                  <thead className="md:table-header-group md:border-b-4 border-secondary pb-2 w-1/2 md:w-full">
                    <tr className=" flex md:table-row flex-col [&>*:nth-child(even)]:bg-white [&>*:nth-child(odd)]:bg-neutral-100 md:[&>*:nth-child(odd)]:bg-white " >                      
                        <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          Since Inception
                        </th>
                        <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          YTD
                        </th>
                        <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          1 Month
                        </th>
                        <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          3 Month
                        </th>
                        <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          6 Month
                        </th>

                        {(oneYear !== null ? <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          1 Year
                        </th> : '')}

                                                {(threeYear !== null ? <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          3 Year
                        </th> : '')}

                                                {(fiveYear !== null ? <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          5 Year
                        </th> : '')}
                        
                      {/* ))} */}
                    </tr>
                  </thead>
                  <tbody
                    className=" md:table-row-group md:border-0 border-secondary pb-2 w-1/2 md:w-full">
                    <tr className="flex flex-col [&>*:nth-child(even)]:bg-white [&>*:nth-child(odd)]:bg-neutral-100 md:bg-primary-text md:[&>*:nth-child(even)]:bg-neutral-100 md:table-row md:py-4 md:py-0 md:border-b" >

                          {/* <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {latestMonthNav} - 100 = ({latestMonthNav -  100 / 100 - 1 })
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                        ({latestMonthNav} - {lastYearNav}) =  {lastNavValues - lastYearNav / lastYearNav - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          ({latestMonthNav} - {oneMonths}) = {latestMonthNav - oneMonths / oneMonths - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {latestMonthNav} - {threeMonths} = {latestMonthNav - threeMonths / threeMonths - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {latestMonthNav} - {sixMonths} = {latestMonthNav - sixMonths / sixMonths - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {latestMonthNav} - {oneYear}  = { (oneYear !== null) ? latestMonthNav - oneYear / oneYear - 1 : "-"}
                          </td>     */}

<td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
                          {latestMonthNav -  100 / 100 - 1 }
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
                         {lastNavValues - lastYearNav / lastYearNav - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
                         {latestMonthNav - oneMonths / oneMonths - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
                        {latestMonthNav - threeMonths / threeMonths - 1}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
                        {latestMonthNav - sixMonths / sixMonths - 1}
                          </td>
                          {(oneYear !== null ?                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
{ (oneYear !== null) ? latestMonthNav - oneYear / oneYear - 1 : "-"}
                          </td>   : '')}
                          {(threeYear !== null ?                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
{ (threeYear !== null) ? latestMonthNav - threeYear / threeYear - 1 : "-"}
                          </td>   : '')}
     {(fiveYear !== null ?                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell md:text-left text-center'}>
{ (fiveYear !== null) ? latestMonthNav - fiveYear / fiveYear - 1 : "-"}
                          </td>   : '')}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )

}

export default TableHistorical