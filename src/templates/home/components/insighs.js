import React from 'react'
import _ from 'lodash'
import { Link } from 'gatsby'
import {
  Card,
  CustomLink,
} from '../../../components'
import { useLocale } from '../../../hooks/use-locale'

const Insighs = ({
  data,
}) => {
  const { locale } = useLocale()
  return (
    <div className='flex flex-col w-full'>
      <div className="container mx-auto py-10 relative px-5">
        <h2 className='text-center'>{_.get(data, 'attributes.insighsTitle')}</h2>
        <div className='absolute  top-[40px] right-[20px] hidden md:flex'>
          <button
            className={'py-2'}
          >
            <CustomLink hasAnimation={true}
              locale={locale}
              customCss={`${locale === 'en' ? 'btn-text' : 'btn-text !text-[14px]'} ${locale.locale !== 'en' ? 'btn-text !text-[14px]' : 'btn-text'} text-secondary font-medium tracking-[1px] leading-[27px] hover:text-rose`}
              label={_.get(data, 'attributes.insighsTextButton')}
              href='/posts' />
          </button>

        </div>
        <div className='flex flex-col md:flex-row gap-[68px] md:gap-6 mt-8'>
          {
            _.map(_.get(data, 'attributes.insigths.data'), (card) => (
              <div className='w-full md:w-4/12' key={card.id}>
                <Link to={`/post/${_.get(card, 'attributes.slug')}?lang=${locale}`}>
                  <Card {...card} />
                </Link>
              </div>
            ))
          }
        </div>
        <div className='top-[40px] right-[20px] flex justify-center md:hidden'>
          <button
            className={'py-2'}
          >
            <CustomLink hasAnimation={true}
              locale={locale}
              customCss={`${locale.locale === 'en' ? 'btn-text' : 'btn-text !text-[14px]'} ${locale === 'en' ? 'btn-text' : 'btn-text !text-[14px]'} text-secondary font-medium tracking-[1px] leading-[27px] hover:text-rose`}
              label={_.get(data, 'attributes.insighsTextButton')}
              href='/posts' />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Insighs
