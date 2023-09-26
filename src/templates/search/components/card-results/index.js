import { Link } from 'gatsby'
import React from 'react'
import { useLocale } from '../../../../hooks/use-locale'

const cardResults = ({
  data,
}) => {
  const { locale } = useLocale()
  return (
    <div className='flex flex-col justify-start'>
      <Link to={`${data?.slug}/?lang=${locale || 'en'}`}>
        {data?.title && <h5 className='mb-2 hover:underline leading-[21px]'>{data.title}</h5>}
        {data?.name && <h5 className='mb-2'>{data.name}</h5>}
      </Link>
      {data?.excerpt && <p className='text-[15px] text-text-primary font-light leading-6'>{data.excerpt}</p>}
      {data?.fundType && <p>{data.fundType}</p>}
    </div>
  )
}

export default cardResults
