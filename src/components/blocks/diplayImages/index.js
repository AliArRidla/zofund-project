import React from 'react'
import _ from 'lodash'
import delve from 'dlv'
import Img from '../../shared/img'

const DisplayImages = ({ images }) => {
  const { data } = images
  return (
    <section className='flex justify-center mb-14 px-[45px] md:px-0'>
      <div className='max-w-[969px] grid grid-cols-1 md:grid-cols-2 gap-7'>
        {
          _.map(data, (image, index) => (
            <div key={index}>

              <Img
                src={delve(image, 'attributes.url')}
                alt={delve(image, 'attributes.name')}
                className="w-full object-fit-cover"
              />

            </div>
          ))
        }
      </div>
    </section>
  )
}

export default DisplayImages
