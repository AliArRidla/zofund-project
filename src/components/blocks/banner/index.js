import React from 'react'
import delve from 'dlv'
import Img from '../../shared/img'

const Banner = (props) => (
  <section className="relative px-4 md:px-0 min-h-[300px] md:min-h-[530px] mb-[100px] md:mb-[0px]">
    <div className="z-20 relative  container mx-auto max-w-[700px]">
      <h1 className="mb-4 text-white text-center px-[58px] md:px-[0px]">{delve(props, 'text')}</h1>

    </div>
    <div className="absolute inset-0 h-[300px] md:h-auto md:z-10  w-full absolute md:relative overflow-x-hidden">
      <Img
        src={delve(props, 'backgroundImage.data.attributes.url')}
        alt={delve(props, 'backgroundImage.data.name')}
        className="h-full max-w-fit md:w-full object-fit-cover absolute md:relative md:max-w-full left-[50%] transform translate-x-[-50%] xl:mb-[100px]"
      />
    </div>
  </section>
)

export default Banner
