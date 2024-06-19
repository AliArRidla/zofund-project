/* eslint-disable no-unused-vars */
import _ from 'lodash'
import React from 'react'
import delve from 'dlv'
import { Spinner, LayoutProduct } from '../../../../components'
import { useProductPage } from '../../../../hooks/use-products'
import { useGlobal } from '../../../../hooks/use-global'
import Filters from '../../../../components/shared/filters'
import ChatNav from '../../../../components/shared/chart'
import TableNav from '../../../../components/table-product'
import TableAnnual from '../../../../components/table-annual'
import AuthService from '../../../../services/auth.service'
import { sanitizedData } from '../../../../helpers/format-description'
import TableHistorical from '../../../../components/table-historical'

const PerformanceView = ({
  data,
  isLoading,
  isError,
  status,
  slug,
  path,
  dataPerformance,
  onChangeShareClass,
  onChangeDate,
  subFundCode,
  periodSelected,
  uri,
}) => {
  const { logout } = AuthService
  const { productPage } = useProductPage()
  const { global } = useGlobal()
  const performance = true

  if (isLoading) {
    return <Spinner />
  }

  if (isError && status === 'error') {
    logout()
  }

  return (
    <LayoutProduct
      data={data}
      productPage={productPage}
      slug={slug}
      uri={`/dashboard/${uri}`}
      urlGoBack={'/dashboard/private-funds/'}
      path={path}
    >
      <div className='container mx-auto flex flex-col pt-[50px] px-5'>
        {
          (!isError && dataPerformance) ? (
            <>
              <Filters
                data={delve(data, 'attributes.share_class_privates.data')}
                filterByMonths={delve(productPage, 'filterByMonths')}
                global={global}
                onChangeShareClass={onChangeShareClass}
                onChangeDate={onChangeDate}
                subFundCode={subFundCode}
                periodSelected={periodSelected}
                performance={performance}
              />
              <>
                <ChatNav
                  dataProducts={productPage}
                  data={dataPerformance}
                />
                <TableNav
                  data={dataPerformance}
                  dataProducts={productPage}
                />
                <TableHistorical
                  data={dataPerformance}
                  dataProducts={productPage}                
                />
                <TableAnnual
                  data={dataPerformance}
                  dataProducts={productPage}
                />                
              </>
            </>
          ) : (
            <div className='flex flex-col items-center justify-center'>
              <p>{delve(productPage, 'errorProduct')}</p>
            </div>
          )
        }
        <div className='container mx-auto md:flex md:flex-row flex-wrap md:justify-center mt-[160px]'>
          <p className='body-3 disclaimer text-muted-tag' dangerouslySetInnerHTML={sanitizedData(_.get(productPage, 'performanceRisk'))}>
          </p>
        </div>

      </div>
    </LayoutProduct>

  )
}

export default PerformanceView
