import React from 'react'
import _ from 'lodash'
import { Header, CustomLink } from '../../../../components'
import { ContentText } from '../../../../components/blocks'

const Disclouser = ({
  data,
  onAcceptDisclouser,
}) => {
  const getColor = (href) => {
    if (href === '/') return 'white'
    return 'secondary'
  }

  const getColorText = (href) => {
    if (href === '/') return 'secondary'
    return 'white'
  }
  if (!data) return null
  return (
    <div className='flex justify-center'>
      <div className='container m-auto'>
        <Header {..._.head(data)} />
        <div className='disclouser-body'>
          <ContentText {...data[1]} notFound={ true } />

        </div>
        <hr />
        <div className='border-t border-muted-medium disclouser'>
          <ContentText {...data[2]} notFound={ true }/>
        </div>
        <div className='flex flex-col-reverse md:flex-row justify-center gap-6 md:gap-10 mx-5 md:mx-0'>
          {_.map(data[3].link, (item) => (
            <button
              onClick={() => {
                if (item.href === '/public-funds') {
                  onAcceptDisclouser()
                }
              }}
              className={`
                rounded-sm
                min-w-[171px]
                min-h-[43px]
                block
                border-secondary
                hover:bg-secondary-lighter
                hover:text-secondary
                border
                bg-${getColor(item.href)}
                py-[6px]
                px-[12px]
                focus:outline-none 
                text-${getColorText(item.href)}
                text-lg`}
              key={item.id}>
              <CustomLink
                customCss={'text-xs font-inter uppercase block font-medium tracking-[1px]'}
                {...item}
              />
            </button>

          ))}
        </div>

      </div>
    </div>
  )
}

export default Disclouser
