import React from 'react'
import _ from 'lodash'
import {
  Accordion,
} from '../../../components/blocks'
import {
  CustomLink,
} from '../../../components'
import { useLocale } from '../../../hooks/use-locale'

const CompanyNews = ({ data, companyNews }) => {
  const { locale } = useLocale()

  return (
    <div className='flex flex-col w-full'>
      <div className="container md:px-5 mx-auto relative flex flex-col md:flex-row">
        <div className='text-left leading-[24px] w-12/12 md:w-4/12 '>
          <h3 className='text-center md:text-left text-[32px] font-light tracking-[1px] leading-[27px] pb-8'>{_.get(data, 'attributes.companyNewsTitle')}</h3>
          <button
            className={'border-secondary py-2 invisible tracking-[1px] text-[12px] md:visible text-center items-center font-medium'}
          >
            <CustomLink
              locale={locale}
              customCss={` ${locale === 'en' ? 'btn-text' : 'btn-text !text-[14px] '} ${locale.locale === 'en' ? 'btn-text' : 'btn-text !text-[14px]'}  text-secondary hover:text-rose no-underline font-medium`}
              label={_.get(data, 'attributes.companyNewsButtonText')}
              href='/company-news' hasAnimation={true} />
          </button>
        </div>
        <div className='w-full md:w-8/12'>
          <Accordion data={_.get(companyNews, 'companyNews')} />
        </div>
        <div className='flex justify-center md:hidden'>
          <button
            className={'border-secondary py-2'}
          >
            <CustomLink
              locale={locale}
              customCss={`${locale === 'en' ? 'btn-text' : 'btn-text !text-[14px]'} ${locale.locale !== 'en' ? 'btn-text !text-[14px]' : 'btn-text'} text-secondary`}
              hasAnimation={true}
              label={_.get(data, 'attributes.companyNewsButtonText')}
              href='/company-news' />
          </button>

        </div>

      </div>
    </div>
  )
}

export default CompanyNews
