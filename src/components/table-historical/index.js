/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { getNavAtStartOfCurrentYear ,getNavAtStartOfYear ,identifyMonthAndDate ,getLastNavForLatestMonth ,getLastNavForLastYear, getLastNavByYear, getLastNavForPeriod, getNavForPeriod, getLastNavForOneMonth, getLastNavForThreeMonths, getLastNavForSixMonths, getLastNavForOneYear } from '../../helpers/get-last-nav-by-year'

const TableHistorical = ({data, dataProducts}) => {
  if (!data && !dataProducts) return null

  const [oneMonthNav, setOneMonthNav] = useState(null);
  const [twoMonthNav, setTwoMonthNav] = useState(null);
  const [threeMonthNav, setThreeMonthNav] = useState(null);
  const [fourMonthNav, setFourMonthNav] = useState(null);
  const [sixMonthNav, setSixMonthNav] = useState(null);
  const [sevenMonthNav, setSevenMonthNav] = useState(null);
  const [oneYearNav, setOneYearNav] = useState(null);
  const [threeYearNav, setThreeYearNav] = useState(null);
  const [fiveYearNav, setFiveYearNav] = useState(null);
  // const [startOfYearNav, setStartOfYearNav] = useState(null);
  const [currentYearNav, setCurrentYearNav] = useState(null);
  // console.log("🚀 ~ TableHistorical ~ threeYearNav:", threeYearNav)
  // console.log("🚀 ~ TableHistorical ~ oneYearNav:", oneYearNav)
  // console.log("🚀 ~ TableHistorical ~ threeYearNav:", threeYearNav)
  // console.log("🚀 ~ TableHistorical ~ fiveYearNav:", fiveYearNav)  


  useEffect(() => {
    const fetchNavData = async () => {
      try {
        const oneMonth = await identifyMonthAndDate(data?.navs, 1);
        const twoMonth = await identifyMonthAndDate(data?.navs, 2);
        const threeMonths = await identifyMonthAndDate(data?.navs, 3);
        const fourMonths = await identifyMonthAndDate(data?.navs, 4);
        const sixMonths = await identifyMonthAndDate(data?.navs, 6);
        const sevenMonths = await identifyMonthAndDate(data?.navs, 7);
        const oneYear = await identifyMonthAndDate(data?.navs, 12)
        
        const currentYear = await getNavAtStartOfCurrentYear(data.navs);
        const threeYear = await identifyMonthAndDate(data?.navs, 36)
        const fiveYear = await identifyMonthAndDate(data?.navs, 60)    

        // const oneYear = await getNavAtStartOfYear(data.navs, 1);        
        // const startOfYear = await getNavAtStartOfYear(data?.navs, 1)    

        setOneMonthNav(oneMonth);
        setTwoMonthNav(twoMonth);
        setThreeMonthNav(threeMonths);
        setFourMonthNav(fourMonths);
        setSixMonthNav(sixMonths);
        setSevenMonthNav(sevenMonths);
        setCurrentYearNav(currentYear);
        setOneYearNav(oneYear);
        setThreeYearNav(threeYear);
        setFiveYearNav(fiveYear);
        // setStartOfYearNav()
      } catch (error) {
        console.error("Error fetching NAV data:", error);
      }
    };

    fetchNavData();
  }, [data?.navs]);

  const { getLastValueByYear} = getLastNavByYear(data?.navs)    
  const latestMonthNav = getLastNavForLatestMonth(data?.navs)
  // const oneMonths = getLastNavForOneMonth(data?.navs)
  // const threeMonths = getLastNavForThreeMonths(data?.navs)  
  // const sixMonths = getLastNavForSixMonths(data?.navs)  
  const lastNavValues = getLastNavForPeriod(data?.navs, 12)
  const lastYearNav = getLastNavForLastYear(data?.navs);
  // console.log("🚀 ~ TableHistorical ~ lastYearNav:", lastYearNav)
  // console.log("🚀 ~ TableHistorical ~ oneYearNav:", oneYearNav)
  // const oneYear = getLastNavForOneYear(data?.navs)
  // const threeYear = getLastNavForOneYear(data?.navs)
  // const fiveYear = getLastNavForOneYear(data?.navs)    
  // console.log("🚀 ~ TableHistorical ~ oneMonths:", oneMonthNav)
  // console.log("🚀 ~ TableHistorical ~ threeMonths:", threeMonthNav)
  // console.log("🚀 ~ TableHistorical ~ sixMonths:", sixMonthNav)
  // console.log("🚀 ~ TableHistorical ~ latestMonthNav:", latestMonthNav)
    
    return (
        <div className="flex flex-col mt-20">
          <div className="container overflow-x-auto">
            <div className="flex flex-col">
              {/* <h4>{delve(dataProducts, 'annualReturn.title')}</h4> */}
              <h4>{delve(dataProducts, 'historyPerformance.title')}</h4>              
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

                        {(lastYearNav || oneYearNav ? <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          1 Year
                        </th> : '')}
                        

                                                {(threeYearNav ? <th                        
                          scope="col"
                          className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag px-2 md:px-6 py-2 md:py-0 text-left"
                        >                        
                          3 Year
                        </th> : '')}

                                                {(fiveYearNav ? <th                        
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

                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {/* {(((latestMonthNav -  100) / 100) * 100 ).toFixed(3) }% */}
                          {(((oneMonthNav - 100) / 100) * 100).toFixed(2)}%
                          </td>
                          {currentYearNav ?
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {/* {(((lastNavValues - currentYearNav) / currentYearNav) * 100).toFixed(3)}% */}
                          {/* {(((lastNavValues - currentYearNav) / currentYearNav) - 1).toFixed(3)}% */}
                          {(((oneMonthNav - lastYearNav) / lastYearNav) * 100).toFixed(2)}%
                          
                          </td>
                          : <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          -
                          </td>
                          }
                          {/* one month */}
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {(((oneMonthNav - twoMonthNav) / twoMonthNav) * 100).toFixed(2)}%
                          {/* {(((latestMonthNav - oneMonthNav) / oneMonthNav) - 1).toFixed(3)}% */}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {(((oneMonthNav - fourMonthNav) / fourMonthNav) * 100).toFixed(2)}%
                          {/* {(((latestMonthNav - threeMonthNav) / threeMonthNav) - 1 ).toFixed(3)}% */}
                          </td>
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {/* {sevenMonthNav } */}
                          {(((oneMonthNav - sevenMonthNav) / sevenMonthNav) * 100).toFixed(2)}%
                          {/* {(((latestMonthNav - sixMonthNav) / sixMonthNav) - 1).toFixed(3)}% */}
                          </td>
                          {/* {lastYearNav} */}
                          {lastYearNav || oneYearNav ?
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {/* {lastYearNav} */}
                          
                          {
                            oneMonthNav !== null ? 
                              (((oneMonthNav - lastYearNav) / lastYearNav) * 100).toFixed(2) + '%' 
                              // (((lastNavValues - lastYearNav) / lastYearNav) - 1 ).toFixed(3) + '%' 
                            : 
                              oneYearNav !== null ? 
                                (((oneMonthNav - oneYearNav) / oneYearNav) * 100).toFixed(2) + '%'
                                // (((lastNavValues - oneYearNav) / oneYearNav) - 1).toFixed(3) + '%'
                              : 
                                '-'
                          }
                          </td>    
                          : ''}
                          {threeYearNav ?
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {(((oneMonthNav - threeYearNav) / threeYearNav) * 100).toFixed(3)}%                          
                          {/* {(((latestMonthNav - threeYearNav) / threeYearNav) -1).toFixed(3)}%                           */}
                          </td>    
                          : ''}                          
                          {fiveYearNav ?
                          <td className={'h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell'}>
                          {(((latestMonthNav - fiveYearNav) / fiveYearNav) * 100).toFixed(3)}%
                          {/* {(((latestMonthNav - fiveYearNav) / fiveYearNav) -1 ).toFixed(3)}% */}
                          </td>    
                          : ''}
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