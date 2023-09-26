import React from 'react'
import delve from 'dlv'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'

const Cta = ({
  content,
  theme,
  image,
  detailProduct = true,
}) => (
  <div className={`flex justify-center content-center ${(detailProduct) ? 'mt-[57px]' : 'mt-[156px]'}`}>
    <div className='container md:px-5'>
      <div
        style={{ backgroundImage: `url(${getStrapiMedia(delve(image, 'data.attributes.formats.large.url'))})` }}
        className={`bg-${theme} bg-origin-border bg-center bg-no-repeat bg-cover`}>
        <div className="flex justify-center items-center h-[162px]">
          <div
            className="cta prose"
            dangerouslySetInnerHTML={sanitizedData(content)}
          />
        </div>
      </div>
    </div>
  </div>
)

Cta.defaultProps = {}

export default Cta
