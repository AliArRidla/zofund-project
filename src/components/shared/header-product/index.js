import React from 'react'
import delve from 'dlv'
import CustomLink from '../custom-link'
import getLocaleVariable from '../../../helpers/get-locale-key-value'

const HeaderProduct = ({
  productPage,
  data,
  locale,
  urlGoBack,
}) => (
  <div className='w-full bg-muted-product'>
    <div className='container mx-auto flex flex-col py-[50px] px-5'>
      <div>
        <div className='flex flex-row items-center'>
          <span className="material-symbols-outlined text-secondary">
            chevron_left
          </span>
          <button
            className={'py-1'}
          >
            <CustomLink
              href={urlGoBack}
              isExternal={delve(productPage, 'buttonBack.isExternal')}
              label={delve(productPage, 'buttonBack.label')}
              target={delve(productPage, 'buttonBack.target')}
              customCss={`${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'} font-medium leading-7 text-secondary hover:text-secondary`}
            />
          </button></div>
      </div>
      <div className='mt-[70px]'>
        {/* {console.log('headers : ', data)} */}
        <h1>{delve(data, `attributes.${getLocaleVariable(locale, 'name')}`)}</h1>
      </div>
      <div className='flex flex-col md:flex-row mt-[45px] gap-[30px] md:gap-[70px] mb-5 md:mb-0'>
        <div>
          <span className={`block ${locale !== 'en' ? 'tag text-[12px]' : 'tag'} mb-2`}>{delve(productPage, 'assetsTypeText')}</span>
          <h5 className='capitalize'>{delve(data, `attributes.${getLocaleVariable(locale, 'fundType')}`)} </h5>
        </div>
        <div>
          <span className={`block ${locale !== 'en' ? 'tag text-[12px]' : 'tag'} mb-2`}>{delve(productPage, 'domicileText')}</span>
          <h5>{delve(data, `attributes.${getLocaleVariable(locale, 'domicile')}`)}</h5>
        </div>
      </div>
    </div>

  </div>
)

export default HeaderProduct
