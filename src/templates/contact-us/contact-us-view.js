import _ from 'lodash'
import React from 'react'
import delve from 'dlv'
import {
  Img,
  CustomLink,
  Spinner,
} from '../../components'
import { getStrapiMedia } from '../../utils'
import { useLocale } from '../../hooks/use-locale'

const ContactUsView = ({
  data,
  isLoading,
  // isError,
  // status,
}) => {
  if (isLoading) {
    return <Spinner />
  }
  const { locale } = useLocale()
  return (
    <div className='flex justify-content border-b border-muted-medium'>
      <div className='container md:px-5 px-0 mx-auto mb-[150px] '>

        <section className="flex justify-center items-center">
          <div className={'container flex md:flex-row flex-col content-center'}>
            <div className="lg:flex-grow md:w-1/2 md:mx-auto flex flex-col justify-center items-center text-center content-center">

              <h1 className={'mt-[70px] mb-4 w-full text-center max-w-[770px]'}>
                {delve(data, 'attributes.header.title')}
              </h1>

              <div className={'aspect-w-16 aspect-h-9 overflow-hidden space-x-4 w-[100%] mt-[100px]'}>
                <Img
                  className={'w-full h-full object-center object-cover lg:w-full lg:h-full'}
                  src={getStrapiMedia(delve(data, 'attributes.header.image.data.attributes.url'))}
                  alt={delve(data, 'attributes.header.image.data.attributes.alt')}
                />
              </div>

            </div>
          </div>
        </section>

        <div className='grid px-5 md:px-0 sm:grid-cols-2 md:grid-cols-4 gap-12 md:gap-10 mt-[100px]'>
          <div className='text-center md:text-left'>
            <h2>{delve(data, 'attributes.contactTitle')}</h2>
          </div>
          {
            _.map(delve(data, 'attributes.contactBlock'), (item) => (
              <div className='text-secondary' key={item.id}>
                <h5 className='mb-[10px]'>{delve(item, 'title')}</h5>
                <p className='text-[15px] text-text-primary font-light leading-6 mb-4 md:mb-7'>{delve(item, 'content')} </p>
                <button
                  className={'py-2 hover:text-rose'}
                >
                  <CustomLink hasAnimation={true}
                    {...delve(item, 'link')}
                    customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} tracking-[1px] font-medium leading-[27px] text-secondary !hover:text-rose`}
                  />
                </button>

              </div>
            ))
          }
          <div className='hidden md:block'></div>
          <div className="md:col-start-2 md:col-span-3 md:mt-5 md:mt-0">
            <div className='aspect-w-5 aspect-h-3 md:aspect-w-16 md:aspect-h-6 w-full md:mt-7'>
              <Img
                className="w-full h-full object-center object-cover lg:w-full lg:h-full"
                src={delve(data, 'attributes.mapimage.data.attributes.url')}
                alt={delve(data, 'attributes.mapimage.data.attributes.alt')}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ContactUsView
