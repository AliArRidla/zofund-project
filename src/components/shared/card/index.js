import React from 'react'
import delve from 'dlv'
import { getStrapiMedia } from '../../../utils'
import Tag from '../tag'
import './card-style.css'

const Card = (props) => (
  <div className="rounded overflow-hidden card-insight">
    <div className="w-full overflow-hidden max-h-[280px] flex justify-center items-center">
      <img className="w-full h-auto" src={getStrapiMedia(delve(props, 'attributes.image.data.attributes.url'))} alt="Sunset in the mountains" />
    </div>
    <div className="flex flex-row gap-2 pt-4 pb-2 border-rose">
      <Tag text={delve(props, 'attributes.assets_class.data.attributes.assetName')} color="rose" />
      <Tag text={delve(props, 'attributes.tag.data.attributes.tagName')} color="rose" />
    </div>
    <div className="py-4">
      <h4 className="font-light hover:underline decoration-1 mb-2">{delve(props, 'attributes.title')}</h4>
      <p className="tag text-text-tag font-normal mb-[20px] text-[13px] tracking-[0px]">{delve(props, 'attributes.date')}</p>
      <p className="text-[15px] text-text-primary leading-[24px]">
        {delve(props, 'attributes.excerpt')}
      </p>

    </div>
  </div>

)

export default Card
