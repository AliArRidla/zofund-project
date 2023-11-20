// eslint-disable-next-line no-unused-vars
import React, { useEffect, useState, Suspense } from 'react'
import _ from 'lodash'
import delve from 'dlv'
import { useCookies } from 'react-cookie'
import {
  Spinner, Select, NoData, CardProducts,
} from '../../components'
import { useProductPage } from '../../hooks/use-products'
import { useGlobal } from '../../hooks/use-global'
import { Disclouser } from './components'
import getOptionsSelect from '../../helpers/get-options-select'
import { Cta } from '../../components/blocks'

const PublicFundsView = ({
  isLoading,
  data,
  dataProducts,
  // status,
  isError,
  onChangeAssetClass,
  locale,
}) => {
  const { onAcceptDisclouser, global } = useGlobal()
  const { productPage, isLodaingProductsPage } = useProductPage()
  const [cookies] = useCookies(['acceptDisclouser'])
  const [options, setOptions] = useState([])
  const [selectedOption, setSelectedOption] = useState(null)

  useEffect(() => {
    const select = [
      {
        options: getOptionsSelect(delve(global, 'listAssetClass')),
        placeholder: delve(
          _.head(getOptionsSelect(delve(global, 'listAssetClass'))),
          'label',
        ),
        label: delve(global, 'filterLabelAssetClass'),
        // onChange: onChangeAssetClass,
      },
    ]
    if (selectedOption !== null) {
      select[0].selectedOption = global.listAssetClass.filter(
        (i) => i.slug === selectedOption.slug,
      )[0].name
    }
    // console.log('dari use effect ', select)
    setOptions(select)
  }, [global, selectedOption])

  const handleAssetClassChange = (item) => {
    setSelectedOption(item) // Update the selected option
    onChangeAssetClass(item) // Call the onChangeAssetClass function
    // update the value here when new locale coming
    const select = [
      {
        options: getOptionsSelect(delve(global, 'listAssetClass')),
        placeholder: delve(
          _.head(getOptionsSelect(delve(global, 'listAssetClass'))),
          'label',
        ),
        label: delve(global, 'filterLabelAssetClass'),
        selectedOption: item.value,
      },
    ]
    // console.log('dari fungsi ', select)
    setOptions(select)
  }
  if (cookies.acceptDisclouser !== 'true') {
    return (
      <>
        <Disclouser
          onAcceptDisclouser={onAcceptDisclouser}
          data={delve(data, 'attributes.blocks')}
        />
        <Cta {...delve(productPage, 'cta')} />
      </>
    )
  }
  if (isLodaingProductsPage && isLoading) {
    return <Spinner loading={isLoading} />
  }
  return (
    <div className="flex justify-content flex-col">
      <div className="container mx-auto px-5">
        <div className="mt-[70px] flex flex-col md:flex-row items-center justify-between">
          <h1 className="mb-[70px] md:mb-0">
            {/* {console.log(productPage)} */}
            {delve(productPage, 'titleListProducts')}
          </h1>
          <div className="headerListing__filters w-full md:w-auto">
            {options && productPage ? (
              _.map(options, (option, idx) => (
                <div key={idx} className="headerListing__filters__box">
                  {/* tedOption)} */}
                  <Select
                    value={selectedOption}
                    onChange={(value) => handleAssetClassChange(value)}
                    {...option}
                  />
                </div>
              ))
            ) : (
              <></>
            )}
          </div>
        </div>
        {(_.size(dataProducts) === 0 || null) && !isError ? (
          <NoData />
        ) : (
          <div>
            {dataProducts?.map((product, idx) => (
              <CardProducts
                product={product}
                productPage={productPage}
                key={idx}
                locale={locale}
              />
            ))}
          </div>
        )}
      </div>
      <Cta {...delve(productPage, 'cta')} />
    </div>
  )
}

export default PublicFundsView
