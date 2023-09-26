import React from 'react'
import delve from 'dlv'
import Columns from './columns'
import CustomLink from '../../shared/custom-link'
import Img from '../../shared/img'

const Footer = ({
  Footer: footer,
  footerBottomLinks,
  locale,
  Navigation: navigation,
}) => (
  <>
    <div className='flex items-center flex-col my-12 '>

      <div className='container p-5 flex flex-wrap justify-between '>
        <div className='w-1/1 md:w-1/4 lg:w-3/12 pr-4'>
          <Img
            className={'m-0 w-full max-w-[230px] mb-7 mr-4'}
            alt={delve(navigation, 'logo.data.attributes.alt')}
            src={delve(navigation, 'logo.data.attributes.url')} />
          <p className='body-text-com'>{delve(footer, 'textUnderLogo')}</p>
        </div>
        <div className='w-1/1 md:w-3/4 lg:w-7/12'>
          {/* this is footer */}
          <Columns btnLink={delve(footer, 'button.link')} columns={delve(footer, 'footerColumns')} />
          {/* accordion navbar */}
          <div className='w-full flex flex-wrap justify-center mt-8 md:mt-0'>
            <p className={`${locale !== 'en' ? 'body-text text-[12px]' : 'body-text'} ${locale.locale !== 'en' ? 'body-text text-[12px]' : 'body-text'}`}>{delve(footer, 'disclaimer')}</p>
          </div>
        </div>
      </div>
    </div>
    <div className='flex items-center flex-col mt-12 border-t border-border'>
      <div className='container flex flex-wrap justify-between p-3 items-center'>
        <p className={`${locale !== 'en' ? 'body-text-small !text-[12px]' : 'body-text-small'} ${locale.locale !== 'en' ? 'body-text-small !text-[12px]' : 'body-text-small'} `}>{delve(footer, 'statement')}</p>
        <ul className='flex flex-row mt-2'>
          {footerBottomLinks && delve(footerBottomLinks, 'bottomLinks').map((link) => (
            <li
              className="mx-4 transition-colors duration-200"
              key={link.id}
            >
              <CustomLink {...link} locale={locale} customCss={`${locale !== 'en' ? 'body-text-small !text-[12px]' : 'body-text-small'} ${locale.locale !== 'en' ? 'body-text-small !text-[12px]' : 'body-text-small'} hover:text-gray-800`} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  </>
)

export default Footer
