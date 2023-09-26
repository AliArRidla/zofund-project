import _ from 'lodash'
import delve from 'dlv'
import React, { useState, useEffect } from 'react'
import { useGlobal } from '../../../hooks/use-global'
import { sanitizedData } from '../../../helpers/format-description'
import { useLocale } from '../../../hooks/use-locale'

const Table = ({
  awards,
  year,
}) => {
  const [awardsListByYear, setAwardsListByYear] = useState([])
  const [headTable, setHeadTable] = useState([])
  const { global } = useGlobal()
  const locale = useLocale()

  useEffect(() => {
    const awardsList = _.filter(awards, { attributes: { year } })
    const head = [_.get(global, 'awards_table_header_1'), _.get(global, 'awards_table_header_2'), _.get(global, 'awards_table_header_3')]
    setHeadTable(head)
    setAwardsListByYear(awardsList)
  }, [year, global])

  return (
    <div className="flex flex-col mt-[65px]">
      <div className="container overflow-x-auto">
        <div className="py-2 inline-block min-w-full">
          <div className="overflow-hidden">
            <table className="min-w-full">
              <thead className="hidden md:table-header-group border-b-[3px] border-secondary pb-2">
                <tr>
                  {
                    !!headTable.length && _.map(headTable, (row) => (
                      <th key={row} scope="col" className={`${locale.locale !== 'en' ? 'tag text-[12px]' : 'tag'} px-6 py-2`}>
                        {row}
                      </th>

                    ))
                  }
                </tr>
              </thead>
              <tbody className='md:table-row-group border-t-[3px] md:border-0 border-secondary pb-2'>
                {
                  !!awardsListByYear.length && _.map(awardsListByYear, (row, idx) => (
                    <tr key={row.id} className={`py-4 md:py-0 flex md:table-row flex-col ${(idx % 2 === 0) ? 'bg-neutral-100' : 'bg-white'}`}>

                      <td className="text-[10px] md:text-[15px] text-muted-tag tracking-[1.5px] md:text-text-primary font-medium md:font-light px-6 py-1 md:py-4 md:whitespace-nowrap uppercase md:normal-case ">
                        {delve(row, 'attributes.Issuing_Party')}
                      </td>
                      <td className="text-[17px] md:text-[15px] md:text-text-primary font-light px-6 py-1 md:py-4 md:whitespace-nowrap">
                        {delve(row, 'attributes.Title')}
                      </td>
                      <td className="text-[11px] md:text-[15px] text-muted-tag md:text-text-primary font-light px-6 py-1 md:py-4 md:whitespace-nowrap flex md:block flex-row items-center">
                        <span className='md:hidden mr-2'>Holder:</span>
                        <div
                          className={'prose table-prose body-3 md:body-2 flex flex-row md:block'}
                          dangerouslySetInnerHTML={sanitizedData(delve(row, 'attributes.Holder'))} />
                      </td>
                    </tr>

                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Table
