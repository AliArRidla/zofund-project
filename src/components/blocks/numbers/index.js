import _ from 'lodash'
import React from 'react'
import { useLocale } from '../../../hooks/use-locale'

const Numbers = ({
  statement,
  numbersBlock,
}) => {
  const { locale } = useLocale()
  // console.log(locale)
  return (
    <div className='flex flex-col justify-center items-center mt-3 md:mt-0 md:h-[276px] mb-2 pt-16 '>
      <div className='container px-[100px]'>
        <div className='flex flex-col md:flex-row justify-between items-center'>
          {
            numbersBlock && _.map(numbersBlock, (block) => (
              <div key={block.id} className="w-auto flex flex-row justify-center items-center">
                <div>
                  <span className= {`text-center md:text-left
                    block
                    ${locale !== 'en' ? 'tag !text-[12px]' : 'tag'}
                    mb-4
                  `}>{block.label}</span>
                  <h4 className='
                    number
                    mb-[55px]
                  '>
                    {block.quantity}
                  </h4>
                </div>

              </div>
            ))
          }

        </div>
      </div>
      <div className='flex text-center leading-[19px]  items-center justify-center lg:justify-start md:items-start container  lg:px-[100px]'>
        <p className={`${locale !== 'en' ? 'body-text !text-[12px]' : 'body-text'} ${locale.locale !== 'en' ? '!text-[12px]' : 'tag'} text-muted-medium`}>{statement}</p>
      </div>

    </div>
  )
}

export default Numbers
