import React from 'react'
import _ from 'lodash'
import delve from 'dlv'
import CustomLink from '../../shared/custom-link'
import { useLocale } from '../../../hooks/use-locale'

const ColumnsWithChild = ({ column, locale }) => (
  <li className="w-1/2 md:w-1/3 lg:w-1/3">
    <div className="text-left">
      <p className="tag mb-6">
        {delve(column, 'head')}
      </p>
      {
        _.get(column, 'links', undefined) && (
          <ul>
            {
              delve(column, 'links', []).map((link, index2) => (
                <li
                  className="mb-4 hover:text-gray-800 transition-colors duration-200"
                  key={`footerColumnLink-${index2}`}
                >
                  <CustomLink
                    {...link}
                    locale={locale}
                    extraCss="justify-start"
                    customCss="btn-text"
                  />
                </li>
              ))}
          </ul>
        )
      }
    </div>
  </li>
)

const ColumnsWithoutChild = ({ column, locale }) => {
  if (column.length) return <></>

  return (

    <li className="w-1/2 md:w-1/3 lg:w-1/3">

      <ul className="text-left m-0">
        { _.get(column, 'headColumnsLink', []).map((link, index2) => (
          <li
            className="mb-4 hover:text-gray-800 transition-colors duration-200"
            key={`footerColumnLink-${index2}`}
          >
            <CustomLink
              {...link}
              locale={locale}
              extraCss="justify-start"
              customCss="btn-text" />
          </li>
        ))}
      </ul>

    </li>
  )
}

const getColumnsObj = (column, index) => {
  let Block
  const { locale } = useLocale()
  switch (true) {
    case column?.links.length > 0:
      Block = ColumnsWithChild
      break
    default:
      Block = ColumnsWithoutChild
      break
  }
  return Block ? <Block key={`index-${index}`} locale={locale} column={column} /> : null
}
const Columns = ({ columns }) => (
  <ul className="text-lg font-light pb-8 flex-wrap justify-center hidden md:flex">
    {columns && columns.map(getColumnsObj)}
  </ul>
)

export default Columns
