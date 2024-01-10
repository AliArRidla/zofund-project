/* eslint-disable no-unused-vars */
import React from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { Link } from 'gatsby'
import CustomLink from '../../shared/custom-link'
import Img from '../../shared/img'
import LocalSwitch from './localSwitch'
import SearchIcon from '../../../assets/icons/search_icon.svg'

const TopNav = ({
  navigation,
  locale,
  location,
  localeList,
  setLocale,
  setOnToogleSearch,
  global,
}) => (
  <>
    <div className="flex flex-row justify-between w-full min-h-[38px] mb-[20px]">
      <Link
        to={`/?lang=${locale || 'en'}`}
        className="flex flex-row items-center"
      >
        <div className="w-[237px] h-[38px] flex flex-row items-center">
          <Img
            className={'m-0'}
            alt={delve(navigation, 'logo.data.attributes.alt')}
            src={delve(navigation, 'logo.data.attributes.url')}
          />
        </div>
      </Link>

      <div className="flex flex-row items-center z-50">
        {navigation
          && _.map(delve(navigation, 'topMenu'), (item) => (
            <div
              key={item.id}
              className="flex flex-row ml-4 border-r h-[11px] pr-4 text-primary hover:text-secondary">
              {item?.href === '/search' ? (
                <div
                  className='flex flex-row text-primary hover:text-secondary'
                  onClick={() => setOnToogleSearch(true)}>
                  <p
                    className="flex items-center hover:cursor-pointer text-inherit active-class">
                    <span className={`font-inter uppercase block text-inherit ${locale === 'en' || '' ? 'text-[10px]' : 'text-[12px]'} tracking-[1.5px] font-medium leading-5 break-keep`}>{_.get(global, 'search.searchLabelHome')} </span>
                    {/* <span className="material-symbols-outlined search-icon text-[15px] top pr-4">search</span> */}
                    <span className="material-symbols-outlined search-icon-new text-[15px] top pr-4"><SearchIcon width={15} /></span>
                  </p>
                </div>
              ) : (
                <CustomLink
                  customCss={`font-bold font-inter uppercase block text-inherit ${locale === 'en' || '' ? 'text-[10px]' : 'text-[12px]'}  tracking-[1.5px] font-medium leading-5`}
                  {...item}
                />
              )}
            </div>
          ))}
        <LocalSwitch
          location={location}
          localeList={localeList}
          setLocale={setLocale}
          locale={locale}
        />
      </div>

    </div>
  </>
)

export default React.memo(TopNav)
