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
      <Slider {...settings}>
        {
          props && _.map(props, (item, index) => {
            // Get desktop and mobile images
            const desktopImage = getStrapiMedia(_.get(item, 'image.data.attributes.url'))
            const mobileImage = _.get(item, 'imageMobile.data.attributes.url')
              ? getStrapiMedia(_.get(item, 'imageMobile.data.attributes.url'))
              : desktopImage // If mobile image doesn't exist, set it to null

            return (
              <div key={`hero-${index}`}>
                {/* <div className="relative lg:min-h-[600px] xl:min-h-[833px] 2xl:max-w-[2000px] mx-auto"> */}
                <div className="relative max-w-full min-h-[600px] min-h-custom">
                  {/* Desktop Image */}
                  <div
                    className={'absolute inset-0 bg-no-repeat bg-cover bg-center transition-opacity duration-1000 desktop-image'}
                    style={{
                      backgroundImage: `url(${desktopImage})`,
                    }}
                  />

                  {mobileImage && (
                    <div
                      className="absolute inset-0 bg-no-repeat bg-cover bg-center transition-opacity duration-1000 mobile-image"
                      style={{
                        backgroundImage: `url(${mobileImage})`,
                      }}
                    />
                  )}

                  {/* Content */}
                  <div className="relative flex-grow sm:px-8 px-9 pt-[120px] padding-top-custom sm:mx-auto md:w-1/2 md:mx-auto flex flex-col justify-center items-center text-center content-center max-w-[700px]">
                    {item?.title && <h1 className="font-canela max-w-[450px] mb-4">{item?.title}</h1>}

                    {item?.subTitle && (
                      <div
                        className="prose hero font-inter font-light max-w-[450px] mb-10"
                        dangerouslySetInnerHTML={sanitizedData(item?.subTitle)}
                      />
                    )}

                    <div className="block space-y-3 md:flex md:space-y-0 space-x-2">
                      {item?.btnLinks && item.btnLinks.map((button, i) => (
                        <button
                          key={`heroButton-${i}`}
                          className={'login-button min-w-[171px] min-h-[43px] block border-secondary border rounded-sm py-[8px] px-[12px] focus:outline-none text-secondary text-lg'}
                        >
                          <CustomLink
                            customCss={`${locale === 'en' ? 'btn-text' : 'btn-text  text-[14px]'} ${locale.locale === 'en' ? 'btn-text' : 'btn-text  text-[14px]'}  tracking-[1px] leading-[27px] font-medium text-secondary'`}
                            locale={locale}
                            {...button}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tailwind's media query styling for transitions */}
                <style>
                  {`
                    /* Default: Desktop image visible, mobile image hidden */
                    .desktop-image {
                      opacity: 1;
                    }
                    .mobile-image {
                      opacity: 0;
                    }

                    /* On mobile screens, show the mobile image and hide the desktop image */
                    @media (max-width: 768px) {
                      .desktop-image {
                        opacity: 0;
                      }
                      .mobile-image {
                        opacity: 1;
                      }
                    }
                  `}
                </style>
              </div>
            )
          })
        }
      </Slider>
    </div>
  )
}

export default Hero
