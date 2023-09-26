import _ from 'lodash'
import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import classNames from 'classnames'
import Select from '../../shared/select'
import { useGlobal } from '../../../hooks/use-global'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'
import { useLocale } from '../../../hooks/use-locale'

const Header = ({
  title,
  subtitle,
  image,
  isLeftTitle,
  isInTheTop,
  filterTags,
  filterAssets,
  onChangeAssetClass,
  onChangeTopic,
  assetClass,
  tag,
}) => {
  const { locale } = useLocale()
  const { global } = useGlobal()
  const [options, setOptions] = useState([])
  const [selectedTagOption, setSelectedTagOption] = useState(null)
  const [selectedAssetOption, setSelectedAssetOption] = useState(null)
  const heroContainerClass = classNames({
    'flex md:flex-row flex-col content-center': true,
    'big-container': isInTheTop && !filterTags,
    container: isInTheTop && filterTags,
    'w-full md:w-[969px]': !isInTheTop,
  })

  const headerTitleClass = classNames({
    'title-font mb-[16px] mt-[70px]  md:my-[75px] ': true,
    'text-center md:text-left max-w-full': isLeftTitle,
    'text-center max-w-[770px]': !isLeftTitle,
  })

  const imageContainerClass = classNames({
    'space-x-4 w-full mb-[100px] md:mb-[70px] min-h-[235px] md:min-h-[350px] ': true,
    'mt-[100px] md:mt-[25px] aspect-w-16 aspect-h-10 sm:aspect-w-16 sm:aspect-h-5':
      isInTheTop,
    'aspect-w-3 aspect-h-1': !isInTheTop,
  })

  const imageClass = classNames({
    'w-full h-full object-center object-cover lg:w-full lg:h-full': true,
  })

  const headerContainerClass = classNames({
    'flex flex-col md:flex-row md:items-end w-full px-5': true,
    'justify-center md:justify-between': filterTags,
    'justify-center': !filterTags,
  })

  useEffect(() => {
    const select = [
      {
        options: _.reduce(
          filterTags,
          (acc, share) => {
            acc.push({
              value: share.attributes.slug,
              label: share.attributes.tagName,
            })
            return acc
          },
          [],
        ),
        placeholder: delve(global, 'filterPlaceholderTopic'),
        label: delve(global, 'filterLabelTopic'),
        onChange: onChangeTopic,
        selectedOption: tag,
      },
      {
        options: _.reduce(
          filterAssets,
          (acc, asset) => {
            acc.push({
              value: asset.attributes.slug,
              label: asset.attributes.assetName,
            })
            return acc
          },
          [],
        ),
        placeholder: delve(global, 'filterPlaceholderAssetClass'),
        label: delve(global, 'filterLabelAssetClass'),
        onChange: onChangeAssetClass,
        selectedOption: assetClass,
      },
    ]
    setSelectedTagOption(tag)
    setSelectedAssetOption(assetClass)

    // console.log(select[0])
    if (selectedTagOption != null) {
      const modifiedStr = _.replace(selectedTagOption, /-zh-(CN|Hant)\s?/g, '')
      if (locale === 'zh-CN') {
        select[0].selectedOption = `${modifiedStr}-zh-CN`
      }

      if (locale === 'zh-Hant') {
        select[0].selectedOption = `${modifiedStr}-zh-Hant`
      }

      if (locale === 'en') {
        select[0].selectedOption = modifiedStr
      }
    } else {
      // console.log('false', selectedTagOption)
    }

    if (selectedAssetOption != null) {
      const modifiedStr = _.replace(selectedAssetOption, /-zh-(CN|Hant)\s?/g, '')
      if (locale === 'zh-CN') {
        select[1].selectedOption = `${modifiedStr}-zh-CN`
      }

      if (locale === 'zh-Hant') {
        select[1].selectedOption = `${modifiedStr}-zh-Hant`
      }

      if (locale === 'en') {
        select[1].selectedOption = modifiedStr
      }
    } else {
      // console.log('false', selectedAssetOption)
    }
    setOptions(select)
  }, [filterTags, filterAssets, locale, global])

  return (
    <section className="flex justify-center items-center p-0">
      <div className={heroContainerClass}>
        <div className="lg:flex-grow md:w-1/2 md:mx-auto flex flex-col justify-center items-center text-center content-center">
          {isInTheTop && title && (
            <div className={headerContainerClass}>
              <h1
                className={
                  isInTheTop && title
                    ? headerTitleClass
                    : 'title-font mt-[70px] mb-[80px]'
                }
              >
                {title}
              </h1>
              {filterTags && (
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  {_.map(options, (option, idx) => (
                    <div key={idx} className="w-auto text-left">
                      <Select {...option} isClearable={true} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
          {!isInTheTop && title && <h2 className="mb-[40px]">{title}</h2>}

          {isInTheTop && subtitle && (
            <div
              className={`prose max-w-[800px] p-5 md:p-0 md:-mt-[60px] md:mb-[80px] ${
                locale === 'zh-CN' ? 'text-[18px] ' : 'body-1'
              }`}
              dangerouslySetInnerHTML={sanitizedData(subtitle)}
            />
          )}

          {delve(image, 'data') && (
            <div className={imageContainerClass}>
              <img
                className={imageClass}
                src={getStrapiMedia(delve(image, 'data.attributes.url'))}
                alt={delve(image, 'data.attributes.alternativeText')}
              />
            </div>
          )}
          {!isInTheTop && subtitle && (
            <div
              className={`prose max-w-[800px] p-5 md:p-0 ${
                locale === 'zh-CN' ? 'text-[18px] tracking[1.7px] ' : 'body-1'
              }`}
              dangerouslySetInnerHTML={sanitizedData(subtitle)}
            />
          )}
        </div>
      </div>
    </section>
  )
}

export default Header
