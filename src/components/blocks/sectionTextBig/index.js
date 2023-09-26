import React from 'react'
import _ from 'lodash'
import delve from 'dlv'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'

const SectionTextBig = ({
  title,
  textUnderTitle,
  image,
}) => {
  function replaceWithBr() {
    return title.replace(/\\n/g, '<br />')
  }

  return (
    <div className="flex flex-col justify-center px-[100] items-center pt-12" data-type={_.kebabCase(title)}>
      <div className="flex flex-col items-center px-4 md:px-[20px] max-w-[770px]">
        <h4 className="text-center">
          <div dangerouslySetInnerHTML={sanitizedData(replaceWithBr())} />
        </h4>
        <div className="mt-[100px] mb-[30px] md:my-[100px] text-center max-h-[365px] max-w-[286px] md:max-h-[700px] md:max-w-[550px] w-full ">
          {delve(image, 'data') && (
            <img
              className="w-full h-full object-center object-cover lg:w-full lg:h-full'"
              src={getStrapiMedia(delve(image, 'data.attributes.url'))}
              alt={delve(image, 'data.attributes.alternativeText')}
            />
          )}
        </div>
        <div className="w-full mb-[66px]">
          <div
            className={'prose body-2 text-center'}
            dangerouslySetInnerHTML={sanitizedData(textUnderTitle)}
          />
        </div>
      </div>
    </div>
  )
}

export default SectionTextBig
