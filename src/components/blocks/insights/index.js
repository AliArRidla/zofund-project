/* eslint-disable no-unused-vars */
import React from 'react'
import _ from 'lodash'
import { Link } from 'gatsby'
import delve from 'dlv'
import Pagination from '../../shared/pagination'
import { getStrapiMedia } from '../../../utils'
import { formatDescription, sanitizedData } from '../../../helpers/format-description'
import { useGlobal } from '../../../hooks/use-global'
import Tag from '../../shared/tag'
import { useLocale } from '../../../hooks/use-locale'

const Insights = ({
  insights,
  pagination,
  onHandleNextPage,
  pageNumber,
  onChangeAssetClass,
}) => {
  const { global } = useGlobal()
  const { locale } = useLocale()

  return (
    <div className='flex justify-center content-center mt-[50px] md:mt-[100px] p-5 md:p-0'>
      <div className='container grid gap-[35px] md:gap-10 grid-cols-1 md:px-5'>
        {
          insights && insights.map((item) => (
            <div key={item.id} className="flex flex-col-reverse md:flex-row gap-[0] md:gap-[100px] md:border-b md:last:border-b-0 md:border-muted-medium pb-10 ">
              <div className='md:basis-9/12'>
                <div className='flex flex-row mb-5 mt-5 md:mt-0 gap-4'>
                  {
                    delve(item, 'attributes.tag.data') && (
                      <Tag
                        text={delve(item, 'attributes.tag.data.attributes.tagName')}
                        color='rose'
                        hasHover={false}
                      />
                    )
                  }
                  {
                    delve(item, 'attributes.assets_class.data') && (
                      <Tag
                        text={delve(item, 'attributes.assets_class.data.attributes.assetName')}
                        color='rose'
                        hasHover={false}
                      />
                    )
                  }
                </div>
                <Link to={`/post/${delve(item, 'attributes.slug')}/?lang=${locale}`}>
                  <h5>{delve(item, 'attributes.title')}</h5>
                </Link>
                <p className='date mb-5 mt-[5px]'>{delve(item, 'attributes.date')}</p>
                <div>
                  <div
                    className={'prose sub-header max-w-[900px] m-0 mr-5'}
                    dangerouslySetInnerHTML={sanitizedData(formatDescription(delve(item, 'attributes.excerpt'), 350))}
                  />

                </div>
              </div>
              <div className="md:basis-3/12">
                <div className="aspect-w-4 aspect-h-3">
                  <img
                    src={getStrapiMedia(delve(item, 'attributes.thumbnail.data.attributes.url'))}
                    alt={getStrapiMedia(delve(item, 'attributes.thumbnail.data.attributes.alt'))}
                    className="w-full h-full object-center object-cover lg:w-full lg:h-full" />
                </div>
              </div>
            </div>
          ))
        }
        {
          pagination && pagination?.total > 5 && (
            <Pagination
              totalPages={Math.ceil(pagination?.total / pagination?.limit)}
              onHandleNextPage={onHandleNextPage}
              items={pagination?.total}
              itemsPerPage={pagination?.limit}
              pageSelected={pageNumber - 1}
            />
          )
        }
      </div>
    </div>
  )
}

export default Insights
