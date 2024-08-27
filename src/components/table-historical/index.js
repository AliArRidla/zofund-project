import React, { useState, useEffect } from 'react';
import delve from 'dlv';
import { 
  getNavAtStartOfCurrentYear, 
  identifyMonthAndDate, 
  getLastNavForLatestMonth,
  getLastNavForLastYear 
} from '../../helpers/get-last-nav-by-year';
import { useLocale } from '../../hooks/use-locale'
import { format, parseISO } from 'date-fns';
import { zhCN, zhTW } from 'date-fns/locale';


const TableHistorical = ({ data, dataProducts }) => {
  if (!data && !dataProducts) return null;

  const [oneMonthNav, setOneMonthNav] = useState(null);
  const [twoMonthNav, setTwoMonthNav] = useState(null);
  const [threeMonthNav, setThreeMonthNav] = useState(null);
  const [fourMonthNav, setFourMonthNav] = useState(null);
  const [sixMonthNav, setSixMonthNav] = useState(null);
  const [sevenMonthNav, setSevenMonthNav] = useState(null);
  const [oneYearNav, setOneYearNav] = useState(null);
  const [threeYearNav, setThreeYearNav] = useState(null);
  const [fiveYearNav, setFiveYearNav] = useState(null);
  const [currentYearNav, setCurrentYearNav] = useState(null);
  const { locale } = useLocale()

  useEffect(() => {
    const fetchNavData = async () => {
      try {
        const oneMonth = await identifyMonthAndDate(data?.navs, 1);
        const twoMonth = await identifyMonthAndDate(data?.navs, 2);
        const threeMonths = await identifyMonthAndDate(data?.navs, 3);
        const fourMonths = await identifyMonthAndDate(data?.navs, 4);
        const sixMonths = await identifyMonthAndDate(data?.navs, 6);
        const sevenMonths = await identifyMonthAndDate(data?.navs, 7);
        const oneYear = await identifyMonthAndDate(data?.navs, 13);
        
        const currentYear = await getNavAtStartOfCurrentYear(data.navs);
        const threeYear = await identifyMonthAndDate(data?.navs, 36);
        const fiveYear = await identifyMonthAndDate(data?.navs, 60);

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
      } catch (error) {
        console.error("Error fetching NAV data:", error);
      }
    };

    fetchNavData();
  }, [data?.navs]);

  const latestMonthNav = getLastNavForLatestMonth(data?.navs);  
  const previousYear = getLastNavForLastYear(data?.navs)
  const { lastNavValue, lastNavDate } = getLastNavForLatestMonth(data?.navs);

    // Function to format dates based on locale
    const formatDate = (dateStr) => {
      if (!dateStr) return 'No data';
      const date = parseISO(dateStr);
      switch (locale) {
        case 'zh-Hant':
          return format(date, 'PPP', { locale: zhTW });          
        case 'zh-CN':
          return format(date, 'PPP', { locale: zhCN });          
        default:
          return format(date, 'yyyy/MM/dd');        
      }
    };
    const asOfText = locale === 'en' 
    ? 'As Of Date' 
    : locale === 'zh-Hant' 
    ? '截至' 
    : '截至';


  return (
    <div className="flex flex-col mt-20">
      <div className="container overflow-x-auto">
        <div className="flex flex-col">
          <h4>{delve(dataProducts, 'historyPerformance.title')}</h4>              
          <p className='tag text-text-tag md:normal-case font-normal text-[10px] tracking-[0px] text-[#454545]'>
            {/* AS OF {oneMonthNav && oneMonthNav.navDate ? new Date(oneMonthNav.navDate).toLocaleDateString() : 'No data'} */}
            {asOfText} {formatDate(oneMonthNav && oneMonthNav.navDate)}
          </p>
        </div>
        <div className="py-2 inline-block min-w-full md:pt-8">
          <div className="overflow-hidden">
            <table className="w-full flex flex-row md:table">
              <thead className="md:table-header-group md:border-b-4 border-secondary pb-2 w-1/2 md:w-full">
                <tr className=" flex md:table-row flex-col [&>*:nth-child(even)]:bg-white [&>*:nth-child(odd)]:bg-neutral-100 md:[&>*:nth-child(odd)]:bg-white ">
                  <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">
                    {locale === 'en' ? 'Since Launch' :  '成立以來'}                          
                  </th>                        
                  <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">                    
                    {locale === 'en' ? 'YTD' :  '今年以来'}                                        
                  </th>
                  <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">                    
                    {locale === 'en' ? '1 Month' : locale !== 'zh-Hant' ? '1个月' : '1個月'}
                  </th>
                  <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5  md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">                    
                    {locale === 'en' ? '3 Month' : locale !== 'zh-Hant' ? '3个月' : '3個月'}
                  </th>
                  <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">
                    {locale === 'en' ? '6 Month' : locale !== 'zh-Hant' ? '6个月' : '6個月'}
                  </th>
                  {oneYearNav ? (
                    <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">                                            
                      {locale === 'en' ? '1 Year' :  '1年'}                    
                    </th>
                  ) : ''}
                  {threeYearNav ? (
                    <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">                      
                      {locale === 'en' ? '3 Year' :  '3年'}
                    </th>
                  ) : ''}

                  {fiveYearNav ? (
                    <th scope="col" className="text-[15px] text-text-primary font-light h-10 md:h-5 md:tag md:normal-case px-2 md:px-6 py-2 md:py-0 text-left">
                      {locale === 'en' ? '5 Year' :  '5年'}
                    </th>
                  ) : ''}
                  
                </tr>
              </thead>
              <tbody className=" md:table-row-group md:border-0 border-secondary pb-2 w-1/2 md:w-full">
                <tr className="flex flex-col [&>*:nth-child(even)]:bg-white [&>*:nth-child(odd)]:bg-neutral-100 md:bg-primary-text md:[&>*:nth-child(even)]:bg-neutral-100 md:table-row md:py-4 md:py-0 md:border-b">                  
                  {oneMonthNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - 100) / 100) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      -
                    </td>
                  )}

                  {currentYearNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - previousYear) / previousYear) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      -
                    </td>
                  )}

{twoMonthNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - twoMonthNav?.navUnit) / twoMonthNav?.navUnit) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      -
                    </td>
                  )}

{fourMonthNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - fourMonthNav?.navUnit) / fourMonthNav?.navUnit) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      -
                    </td>
                  )}
                  
                  {sevenMonthNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - sevenMonthNav?.navUnit) / sevenMonthNav?.navUnit) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      -
                    </td>
                  )}
                  
                  {oneYearNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - oneYearNav?.navUnit) / oneYearNav?.navUnit) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    ''
                  )}
                  
                  {threeYearNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - threeYearNav?.navUnit) / threeYearNav?.navUnit) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    ''
                  )}
                  {fiveYearNav ? (
                    <td className="h-10 text-[15px] text-text-primary pl-8 font-light px-6 py-2 md:py-4 md:whitespace-nowrap uppercase md:normal-case md:table-cell">
                      {(((oneMonthNav?.navUnit - fiveYearNav?.navUnit) / fiveYearNav?.navUnit) * 100).toFixed(2)}%
                    </td>
                  ) : (
                    ''
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableHistorical;
