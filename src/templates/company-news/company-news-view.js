import React from 'react'
import { Spinner, BlockManager } from '../../components'
import './company-news-style.css'

const CompanyNewsView = ({
  data,
  isLoading,
}) => {
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }

  return (
    <div className='companyNews-container'>
      {data && <BlockManager blocks={data} maxWidth="770px" />}
    </div>

  )
}

export default CompanyNewsView
