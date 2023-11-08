import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import CustomLink from '../../shared/custom-link'
import { useLocale } from '../../../hooks/use-locale'
import AuthService from '../../../services/auth.service'

const ColumnsWithChild = ({ column, locale }) => (
  <li className="w-1/2 md:w-1/3 lg:w-1/3">
    <div className="text-left">
      <p className={`${locale !== 'en' ? 'tag text-[12px]' : 'tag'} mb-6`}>
        {delve(column, 'head')}
      </p>
      <ul>
        {delve(column, 'links')
          && delve(column, 'links').map((link, index2) => (
            <li
              className="mb-4 hover:text-gray-800 transition-colors duration-200"
              key={`footerColumnLink-${index2}`}
            >
              <CustomLink
                {...link}
                locale={locale}
                extraCss="justify-start"
                customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} tracking-[1px] font-medium leading-[27px]`}
              />
            </li>
          ))}
      </ul>
    </div>
  </li>
)

const ColumnsWithoutChild = ({ column, locale, btnLink }) => {
  const { getCurrentUser } = AuthService
  const user = getCurrentUser()
  const [isLogged, setIsLogged] = useState(false)
  useEffect(() => {
    if (user) {
      setIsLogged(true)
    } else {
      setIsLogged(false)
    }
  }, [user])

  return (
    <><li className="w-1/2 md:w-1/3 lg:w-1/3">
      <ul className="text-left m-0">
        {delve(column, 'headColumnsLink')
        && delve(column, 'headColumnsLink').map((link, index2) => (
          <li
            className="mb-4 hover:text-gray-800 transition-colors duration-200 -mt-1"
            key={`footerColumnLink-${index2}`}
          >
            <CustomLink
              {...link}
              locale={locale}
              extraCss="justify-start"
              customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} tracking-[1px] font-medium leading-[27px]`} />
            {/* <CustomLink
              {...link}
              locale={locale}
              extraCss="justify-start"
              customCss="tag mb-6"/> */}
          </li>
        ))}
      </ul>
      {!isLogged ? (
        <div className='pb-[22px]'>
          <CustomLink
            extraCss={`
        flex
        justify-center
        login-button
        min-w-[171px]
        min-h-[43px]
        mt-[24px]
        block 
        border-secondary
        border
        rounded-sm
        py-[8px]
        px-[12px]
        focus:outline-none 
        text-secondary                                    
        text-lg`}
            customCss={`${locale === 'en' || '' ? 'btn-text ' : 'btn-text !text-[14px]'} tracking-[1px] font-bold font-inter uppercase block`}
            href='/dashboard/private-funds/'
            label={btnLink?.label} />
          {/* {console.log(btnLink?.href)} */}
        </div>
      ) : <></> }

    </li></>)
}

const getColumnsObj = (column, index, btnLink) => {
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
  return Block ? <Block key={`index-${index}`} btnLink={btnLink} locale={locale} column={column} /> : null
}
const Columns = ({ columns, btnLink }) => (
  <ul className="text-lg font-light pb-8 flex-wrap justify-center hidden md:flex">
    {columns && columns.map((column, index) => getColumnsObj(column, index, btnLink))}
  </ul>
)

export default Columns
