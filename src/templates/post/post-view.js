import React, { useState } from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { useGlobal } from '../../hooks/use-global'
import {
  Tag,
  Spinner,
  Markdown,
  CustomLink,
} from '../../components'
import CardRelated from './component/card'
import { useLocale } from '../../hooks/use-locale'
import { Cta } from '../../components/blocks'
import { useProductPage } from '../../hooks/use-products'

const PostView = ({ data, isLoading, related }) => {
  const { productPage } = useProductPage()
  const { global } = useGlobal()
  const { locale } = useLocale()
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }
  const [readMore, setReadMore] = useState(false)
  const handleReadMore = (value) => {
    setReadMore(value)
  }
  return (

    <section className="py-[70px] px-4 z-0">
      <div className="relative mx-auto max-w-[770px]">
        <div className='flex flex-row mb-5'>
          <div className='flex flex-row mb-5 mt-5 md:mt-0 gap-3'>
            {
              delve(data, 'attributes.tag.data') && (
                <Tag
                  text={delve(data, 'attributes.tag.data.attributes.tagName')}
                  color='rose'
                  hasHover={false}
                />
              )
            }
            {
              delve(data, 'attributes.assets_class.data') && (
                <Tag
                  text={delve(data, 'attributes.assets_class.data.attributes.assetName')}
                  color='rose'
                  hasHover={false}
                />
              )
            }
          </div>

        </div>

        <h1>{delve(data, 'attributes.title')}</h1>
        <p className='date mt-6'>{delve(data, 'attributes.date')}</p>
        <div className={`prose sub-header max-w-full ${readMore ? 'max-h-full' : 'max-h-[2000px]'} overflow-clip pt-12 md:pt-[70px]`}>
          <Markdown html={delve(data, 'attributes.content')} />
        </div>
        <div className={`flex btn-read  ${readMore ? 'h-0' : 'h-[600px]'} justify-center items-end`}>
          {readMore
            ? <></> : <button
              className={'py-2 flex items-center'} onClick={() => { handleReadMore(true) }}
            >
              <span className={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} tracking-[1px] font-medium leading-[27px] text-secondary hover:text-rose`}>{delve(global, 'btnPostReadAll')}</span>
              <span className='hover-btn-animation' style={{ bottom: 0 }}></span>
            </button>
          }
        </div>
      </div>
      {!_.isEmpty(related) ? <div className='container mx-auto py-10 relative md:px-5 mt-[100px] md:mt-[150px]'>
        <div className='text-center mb-[40px]'>
          <h2>{delve(global, 'relatedPostTitle')}</h2>
          <div className='absolute  top-[40px] right-[20px] hidden md:flex'>
            <button
              className={'py-2'}
            >
              <CustomLink hasAnimation={true}
                customCss={`${locale.locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} ${locale !== 'en' ? 'btn-text text-[14px]' : ''} text-secondary font-medium tracking-[1px] leading-[27px] hover:text-rose`}
                label={delve(global, 'btnPostReadAll')}
                href='/posts' />
            </button>

          </div>
        </div>
        <div className='flex flex-col md:flex-row gap-8'>
          {
            related && _.map(related, (item) => (
              <CardRelated
                key={item.id}
                item={item}
                locale={locale}
              />

            ))
          }
        </div>
      </div> : <></>}

      <Cta detailProduct={true}
        {...productPage?.cta}
      />
    </section>
  )
}

export default PostView
