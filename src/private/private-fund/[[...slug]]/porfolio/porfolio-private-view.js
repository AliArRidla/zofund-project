import _ from 'lodash'
import React from 'react'
import { Spinner, LayoutProduct, BlockChart } from '../../../../components'
import { useProductPage } from '../../../../hooks/use-products'
import { useLocale } from '../../../../hooks/use-locale'
import AuthService from '../../../../services/auth.service'
import { sanitizedData } from '../../../../helpers/format-description'

const PorfolioView = ({
  data,
  isLoading,
  isError,
  status,
  slug,
  path,
  uri,
}) => {
  const { locale } = useLocale()
  const { productPage } = useProductPage()
  const { logout } = AuthService

  if (isLoading) {
    return <Spinner />
  }

  if (isError && status === 'error') {
    logout()
  }
  const privateData = {
    top_holdings: _.get(data, 'attributes.top_holding_privates'),
    region_allocations: _.get(data, 'attributes.region_allocation_privates'),
    sector_allocations: _.get(data, 'attributes.sector_allocation_privates'),
    credit_exposures: _.get(data, 'attributes.credit_exposure_privates'),
  }

  return (
    <LayoutProduct
      path={path}
      data={data}
      productPage={productPage}
      slug={slug}
      uri={`/dashboard/${uri}`}
      urlGoBack={'/dashboard/private-funds/'}
    >
      <div className='container mx-auto flex flex-col md:pt-[50px] px-5'>
        {
          productPage && _.map(productPage?.porfolioBlock, (item, index) => (
            <BlockChart
              key={index}
              private={true}
              locale={locale}
              data={_.get(privateData, `${item.slug}`)}
              {...item}
            />
          ))
        }
        <div className='container mx-auto md:flex md:flex-row flex-wrap md:justify-center mt-[160px]'>
          <p className='body-3 disclaimer text-muted-tag' dangerouslySetInnerHTML={sanitizedData(_.get(productPage, 'portfolioRisk'))}>
          </p>
        </div>
      </div>
    </LayoutProduct>

  )
}

export default PorfolioView
