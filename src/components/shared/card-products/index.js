import _ from 'lodash'
import React, { useEffect, useState } from 'react'
import delve from 'dlv'
import getLocaleVariable from '../../../helpers/get-locale-key-value'
import CustomLink from '../custom-link'
import TableProduct from '../table-product'
import SelectShare from '../selectShare'

const CardProducts = ({
  product,
  productPage,
  locale,
  uri = '/public-fund/',
}) => {
  const { codeClassCurrency } = delve(product, 'attributes')
  const [shareClassInfo, setShareClassInfo] = useState({})
  const [options, setOptions] = useState([])
  const [selectedOption, setSelectedOption] = useState(null)
  const shares = _.get(product, 'attributes.share_classes.data', undefined)
  const sharesPrivate = _.get(
    product,
    'attributes.share_class_privates.data',
    undefined,
  )

  const onChangeAssetClass = (value) => {
    setSelectedOption(value)
    const dataToFilter = shares || sharesPrivate
    _.filter(dataToFilter, (share) => {
      if (share.attributes.codeClassCurrency === value.label2) {
        const info = {
          attributes: {
            ...product.attributes,
            ...delve(share, 'attributes'),
          },
        }
        // javascript object delete one key
        delete info.share_classes
        // console.log('info', info)
        setShareClassInfo(info)
      }
    })
  }

  const handleShareClass = (value) => {
    // setSelectedOption(value)
    onChangeAssetClass(value)
    const sharesOp = shares || sharesPrivate
    // console.log('🚀 ~ file: index.js:58 ~ useEffect ~ sharesOp:', sharesOp)
    const optionShareClass = _.reduce(
      sharesOp,
      (acc, share) => {
        acc.push({
          value: share.attributes.subFundCode,
          label2: share.attributes.codeClassCurrency,
          label: share.attributes[getLocaleVariable(locale, 'codeClassCurrency')],
          id: share.attributes.id_sort,
        })
        return acc
      },
      [],
    )
    const filteredOptions = optionShareClass.sort((a, b) => {
      // First, compare by codeClassCurrency
      if (a.label2 === codeClassCurrency && b.label2 !== codeClassCurrency) {
        return -1
      } if (a.label2 !== codeClassCurrency && b.label2 === codeClassCurrency) {
        return 1
      }
      // If codeClassCurrency is the same, compare by id
      return a.id - b.id
    })

    const select = [
      {
        options: filteredOptions,
        placeholder: null,
        label: delve(productPage, 'shareClassFilterLabel'),
        selectedOption: value,
        // onChange: onChangeAssetClass,
      },
    ]
    setOptions(select)
  }

  useEffect(() => {
    const dataToFilter = shares || sharesPrivate
    const sortedShareClasses = _.orderBy(dataToFilter, ['attributes.id_sort'], ['desc'])
    const firstShareClass = _.head(sortedShareClasses)
    const mergedData = {
      attributes: {
        ...product.attributes,
        ...firstShareClass?.attributes,
      },
    }
    // console.log('first class ', firstShareClass)
    // console.log('merged data', mergedData)
    // console.log('dataFilter', dataToFilter)
    setShareClassInfo(mergedData)
  }, [product])

  useEffect(() => {
    const sharesOp = shares || sharesPrivate
    // console.log('🚀 ~ file: index.js:58 ~ useEffect ~ sharesOp:', sharesOp)
    const optionShareClass = _.reduce(
      sharesOp,
      (acc, share) => {
        acc.push({
          value: share.attributes.subFundCode,
          label2: share.attributes.codeClassCurrency,
          label: share.attributes[getLocaleVariable(locale, 'codeClassCurrency')],
          id: share.attributes.id_sort,
        })
        // console.log('filtered data share', share)
        return acc
      },
      [],
    )
    // const filteredOptions = optionShareClass.sort((a, b) => {
    //   // First, compare by codeClassCurrency
    //   if (a.label2 === codeClassCurrency && b.label2 !== codeClassCurrency) {
    //     return -1
    //   } if (a.label2 !== codeClassCurrency && b.label2 === codeClassCurrency) {
    //     return 1
    //   }
    //   // If codeClassCurrency is the same, compare by id
    //   return a.id - b.id
    // })

    const filteredOptions = _.orderBy(optionShareClass, ['id'], ['desc'])
    // console.log('filtered data', filteredOptions)
    const select = [
      {
        options: filteredOptions,
        placeholder: null,
        label: delve(productPage, 'shareClassFilterLabel'),
        // selectedOption: selectedOption,
        onChange: onChangeAssetClass,
      },
    ]

    if (selectedOption !== null) {
      select[0].selectedOption = selectedOption
    }
    setOptions(select)
  }, [shares, sharesPrivate, codeClassCurrency, productPage, locale, selectedOption])

  return (
    <div className="my-5 flex flex-col min-h-[300px]">
      <div className="my-5 flex flex-col md:flex-row justify-between">
        <div className="max-w-3xl">
          <h4 className="md:mb-6">
            {_.get(product, `attributes.${getLocaleVariable(locale, 'name')}`)}
          </h4>
          <div className="flex flex-row items-center">
            <div className="headerListing__filters w-full md:w-auto">
              {_.map(options, (option, idx) => (
                <div
                  key={idx}
                  className="flex flex-col md:flex-row items-center w-full md:w-[300px]"
                >
                  <SelectShare value={selectedOption} onChange={(value) => handleShareClass(value)} {...option} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="my-5 flex flex-row justify-between md:justify-end md:items-end mt-5 md:mt-0">
          <CustomLink
            locale={locale}
            customCss={`text-center ${
              locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'
            } tracking-[1px] leading-6`}
            extraCss={
              'mr-5 text-white bg-secondary rounded-sm border hover:border-secondary hover:text-secondary px-5 py-2 uppercase hover:bg-secondary-lighter h-[43px] w-full md:w-auto justify-center'
            }
            href={`${uri}${delve(product, 'attributes.slug')}/performance/`}
            label={delve(productPage, 'textBtnPerformance')}
          />
          <CustomLink
            locale={locale}
            customCss={`text-center ${
              locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'
            } tracking-[1px] leading-6`}
            extraCss={
              'text-white bg-secondary rounded-sm border hover:border-secondary hover:text-secondary px-5 py-2 uppercase hover:bg-secondary-lighter h-[43px] w-full md:w-auto justify-center'
            }
            href={`${uri}${delve(product, 'attributes.slug')}/overview/`}
            label={delve(productPage, 'textBtnFundDetail')}
          />
        </div>
      </div>
      <div className="flex flex-col md:flex-row flex-wrap mb-6 min-h-[130px]">
        {_.map(
          delve(productPage, 'shareInformationListingProducts.fieldsTable'),
          (row, idx) => (
            <TableProduct
              width="w-full md:w-1/3"
              listIdx={[0, 1, 2]}
              locale={locale}
              data={shareClassInfo}
              row={row}
              idx={idx}
              key={idx}
              status={uri}
            />
          ),
        )}
      </div>
    </div>
  )
}

export default CardProducts
