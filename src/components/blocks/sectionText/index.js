import React from 'react'
import _ from 'lodash'
import delve from 'dlv'
import classNames from 'classnames'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'
import CustomLink from '../../shared/custom-link'
import SectionTextBig from '../sectionTextBig'
import SectionTextLarge from '../sectionTextlarge'
import { useLocale } from '../../../hooks/use-locale'

const SectionRightText = (props) => {
  const {
    title,
    textContentRight,
    image,
    btnLinks,
    pictureIsVertical,
    isHome,
    mobileViewTextIsToLeft,
    locale,
  } = props

  const imageWrapper = classNames({
    'md:px-0 w-full h-full flex justify-center items-center': true,
    'px-[70px]': !pictureIsVertical,
    'px-0': pictureIsVertical,
  })

  const imageContainer = classNames({
    'w-auto h-auto max-w-[250px] md:max-h-[260px] md:max-w-[378px] md:max-h-[420px] flex justify-center items-center overflow-hidden': pictureIsVertical,
    'w-full aspect-w-4 aspect-h-3': !pictureIsVertical,

  })

  const imageClass = classNames({
    'w-full !h-full object-center object-cover lg:w-full lg:h-full': true,
    'h-max': pictureIsVertical,
  })

  const sectionRightContainer = classNames({
    'flex flex-col text-left': true,
    'w-full md:w-1/2 items-center': textContentRight || !title,
    'w-full md:w-4/12 items-end md:px-[20px]': !textContentRight && title,
    'md:px-[0px]': pictureIsVertical,
    'hidden md:flex': isHome,
  })

  return (
    <div className={`${sectionRightContainer} `} >
      <div className=" lg:flex flex-col items-center justify-center w-full h-full pb-0">
        {textContentRight && (
          <div
            className={`prose body-2 ${mobileViewTextIsToLeft ? 'text-left' : 'text-center'} md:text-left`}
            dangerouslySetInnerHTML={sanitizedData(textContentRight)}
          />

        )}
        {(delve(image, 'data'))
          && <div className={imageWrapper}>
            <div className={imageContainer}>
              <img
                className={imageClass}
                src={getStrapiMedia(delve(image, 'data.attributes.url'))}
                alt={delve(image, 'data.attributes.alternativeText')}
              />
            </div>
          </div>
        }
        {textContentRight && btnLinks && _.map(btnLinks, (btn) => (
          <div className="m-0 mt-5 w-full">
            <button
              key={btn.id}
              className={'py-2'}
            >
              <CustomLink
                locale={locale}
                {...btn}
                customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} hover:text-rose tracking-[1px] font-medium leading-[27px] text-secondary`} hasAnimation={true} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

const SectionLeftText = ({
  title,
  textUnderTitle,
  textContentRight,
  btnLinks,
  theme,
  mWidth,
  image,
  pictureIsVertical,
  mobileViewTextIsToLeft,
  locale,
}) => {
  const sectionLeftContainer = classNames({
    'flex-grow flex flex-col px-0  md:px-0': true,
    'md:px-0 items-center justify-center': pictureIsVertical,
    'w-full md:w-1/2 text-center': textContentRight || !title,
    'w-full md:w-4/12 text-left md:px-[20px]': !textContentRight && title,
    'w-full text-left md:px-[20px] ': !image && !textContentRight,

  })
  return (
    <div className={`${sectionLeftContainer} ${mWidth}`}>
      {theme === 'primary' && title && (
        <h3 className='mb-4 text-left text-[25px] leading-[32px]'>
          {title}
        </h3>
      )}
      {theme === 'secondary' && title && (
        <h5 className='mb-2 md:mb-4 text-left leading-[24px] '>
          {title}
        </h5>
      )}
      {
        textUnderTitle && (
          <div className='flex items-start h-auto text-[15px] text-text-primary leading-[24px]'>
            <div
              className={`prose body-2 ${mobileViewTextIsToLeft ? 'text-left' : 'text-center'} md:text-left md:mr-[56px]`}
              dangerouslySetInnerHTML={sanitizedData(textUnderTitle, 350)}
            />
          </div>

        )
      }
      {!textContentRight && btnLinks && _.map(btnLinks, (btn, idx) => (
        <div className="m-0 mt-2 md:mt-[40px] font-medium tracking-[1px] leading-[27px] hover:text-rose" key={idx}>

          <button
            key={btn.label}
            className={'py-2'}
          >
            <CustomLink
              locale={locale}
              {...btn} customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} tracking-[1px] font-medium text-secondary`} hasAnimation={true} />
          </button>

        </div>
      ))}
    </div>
  )
}
const SectionText = (props) => {
  const {
    hasTopLine,
    title,
    textUnderTitle,
    textContentRight,
    image,
    theme,
    btnLinks,
    isBig,
    isLarge,
    maxWidth,
    pictureIsVertical,
    isHome,
    mobileViewTextIsToLeft,
  } = props
  const { locale } = useLocale()
  const sectionTextContainer = classNames({
    // 'max-w-[969px]': true,
    'border-t border-text-lightest': hasTopLine,
    'border-0': !hasTopLine,
  })

  if (isBig) {
    return <SectionTextBig {...props} />
  }

  if (isLarge) {
    return <SectionTextLarge {...props} />
  }

  const mWidth = `max-w-[${maxWidth}px]`
  const block = classNames({
    'flex md:flex-row w-full content-center py-14 gap-[0px] max-w-[965px] m-auto ': true,
    // why I need flex col reverse
    'flex-col-reverse': !_.isNull(image?.data),
    'flex-col': _.isNull(image?.data),
  })
  return (
    <div className="flex justify-center items-center px-5 md:px-0" data-type={_.kebabCase(title)}>
      <div
        className={`${sectionTextContainer}`}
        style={{ width: maxWidth ? `${maxWidth}px` : '100%' }}
      >
        <div
          className={block}
        >
          <SectionLeftText
            mWidth={mWidth}
            title={title}
            textUnderTitle={textUnderTitle}
            textContentRight={textContentRight}
            image={image}
            btnLinks={btnLinks}
            theme={theme}
            pictureIsVertical={pictureIsVertical}
            mobileViewTextIsToLeft={mobileViewTextIsToLeft}
            locale={locale}
          />
          {
            (textContentRight || image?.data) && (
              <SectionRightText
                mWidth={mWidth}
                title={title}
                textContentRight={textContentRight}
                image={image}
                btnLinks={btnLinks}
                pictureIsVertical={pictureIsVertical}
                isHome={isHome}
                mobileViewTextIsToLeft={mobileViewTextIsToLeft}
                locale={locale}
              />
            )
          }
        </div>

      </div>
    </div>
  )
}

export default SectionText
