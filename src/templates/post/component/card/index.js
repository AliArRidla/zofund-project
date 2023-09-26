import React from 'react'
import { Link } from 'gatsby'
import delve from 'dlv'
import { getStrapiMedia } from '../../../../utils'
import { formatDescription, sanitizedData } from '../../../../helpers/format-description'
import { Tag } from '../../../../components'

const CardRelated = ({ item, locale }) => (
  <div key={item.id} className="w-full md:w-1/3">
    <div className="">
      <div className="aspect-w-4 aspect-h-3">
        <img
          src={getStrapiMedia(delve(item, 'image.formats.small.url'))}
          alt={delve(item, 'image.formats.small.alt')}
          className="w-full h-full object-center object-cover lg:w-full lg:h-full" />
      </div>
    </div>
    <div className=''>
      <div className='flex flex-row mb-5 mt-5'>
        {
          delve(item, 'tag') && (
            <Tag
              text={delve(item, 'tag.tagName')}
              color='rose'
              hasHover={false}
            />
          )
        }
        {
          delve(item, 'attributes.assetClass') && (
            <Tag
              text={delve(item, 'attributes.assetClass')}
              color='primary'
            />
          )
        }
      </div>
      <Link to={`/post/${delve(item, 'slug')}/?lang=${locale}`}>
        <h4 className='hover:underline decoration-1 leading-7'>{delve(item, 'title')}</h4>
      </Link>
      <p className='date mb-5 mt-2'>{delve(item, 'date')}</p>
      <div>
        <div
          className={'prose text-[15px] text-text-primary leading-6 font-light max-w-[900px] m-0 mr-5'}
          dangerouslySetInnerHTML={sanitizedData(formatDescription(delve(item, 'excerpt'), 350))}
        />

      </div>
    </div>

  </div>
)

export default CardRelated
