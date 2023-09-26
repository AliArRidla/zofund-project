import React from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { navigate } from 'gatsby'
import {
  Spinner,
  BlockManager,
  Seo,
} from '../../components'
import { useLocale } from '../../hooks/use-locale'

const PageView = ({
  data,
  isError,
  // status,
  isLoading,
  location,
}) => {
  const { locale } = useLocale()
  const blocks = delve(data, 'attributes.blocks')

  if (isLoading) {
    return <Spinner loading={isLoading} />
  }
  if (_.isEmpty(data) || isError) {
    navigate(`/no-found?lang=${locale || 'en'}`)
  }

  if (typeof window !== 'undefined') {
    window.scrollTo(0, 0)
  }
  return (
    <div className='flex justify-center' data-type={location.pathname}>
      <Seo title={'pages'} />
      <BlockManager blocks={blocks} location={location} />
    </div>
  )
}

export default PageView
