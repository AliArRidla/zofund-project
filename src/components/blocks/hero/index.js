import React from 'react'
import Slider from 'react-slick'
import _ from 'lodash'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'
import CustomLink from '../../shared/custom-link'
import './hero-styles.css'
import { useLocale } from '../../../hooks/use-locale'

const Hero = (props) => {
  const { locale } = useLocale()
  const settings = {
    dots: true,
    infinite: true,
    autoplay: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,

  }

  return (
    <div className='hero-container'>
      <Slider
        {...settings}>
        {
          props && _.map(props, (item, index) => (
            <div key={`hero-${index}`}>
              <div
                className="min-h-[600px] flex flex-col content-center bg-origin-border bg-no-repeat bg-cover bg-clip-border"
                style={{
                  backgroundImage: `url(${getStrapiMedia(_.get(item, 'image.data.attributes.url'))})`,
                }}
              >
                <div className="flex-grow sm:px-8 px-9 sm:mx-auto md:w-1/2 md:mx-auto flex flex-col justify-center items-center text-center content-center max-w-[700px]">
                  {item?.title && <h1 className="font-canela max-w-[450px] mb-4">{item?.title}</h1>}

                  {item?.subTitle && <div className="prose hero font-inter font-light max-w-[450px] mb-10" dangerouslySetInnerHTML={sanitizedData(item?.subTitle)} />}
                  <div className="block space-y-3 md:flex md:space-y-0 space-x-2">
                    {item?.btnLinks
                      && item.btnLinks.map((button, i) => (
                        <button key={`heroButton-${i}`} className={`login-button
                        min-w-[171px]
                        min-h-[43px]
                        block 
                        border-secondary
                        border
                        rounded-sm
                        py-[8px]
                        px-[12px]
                        focus:outline-none 
                        text-secondary                                    
                        text-lg`}>
                          <CustomLink customCss={`${locale === 'en' ? 'btn-text' : 'btn-text  text-[14px]'} ${locale.locale === 'en' ? 'btn-text' : 'btn-text  text-[14px]'}  tracking-[1px] leading-[27px] font-medium text-secondary'`} locale={locale} {...button} />
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          ))
        }
      </Slider>

    </div>
  )
}

export default Hero
