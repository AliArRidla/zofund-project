import React from 'react'
import { Spinner, BlockManager } from '../../components'
import './careers-style.css'

const CareersView = ({
  isLoading,
  data,
  // isError,
  // status,
}) => {
  if (isLoading) {
    return <Spinner loading={isLoading} />
  }

  return (
    <div className='careers-container'>
      {data && <BlockManager blocks={data} />}
    </div>

  )
}

export default CareersView
