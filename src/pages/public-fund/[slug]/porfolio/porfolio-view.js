import _ from 'lodash'
import React from 'react'
import { Spinner, LayoutProduct, BlockChart } from '../../../../components'
import { useProductPage } from '../../../../hooks/use-products'
import { useLocale } from '../../../../hooks/use-locale'
import { sanitizedData } from '../../../../helpers/format-description'

const PorfolioView = ({
  data,
  isLoading,
  // isError,
  // status,
  slug,
  path,
}) => {
  const { locale } = useLocale()
  const { productPage } = useProductPage()
  if (isLoading) {
    return <Spinner />
  }

  return (
    <LayoutProduct
      path={path}
      data={data}
      productPage={productPage}
      slug={slug}
      urlGoBack={_.get(productPage, 'buttonBack.href')}
    >
      <div className='container mx-auto flex flex-col md:pt-[50px] px-5'>
        {
          productPage && _.map(productPage.porfolioBlock, (item, index) => (
            <BlockChart
              key={index}
              locale={locale}
              data={_.get(data, `attributes.${item.slug}`)}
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
