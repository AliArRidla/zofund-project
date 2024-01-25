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
          <li className="mx-4 transition-colors duration-200">
            <a className='flex items-center mt-2' href="https://wecreate.com.hk/web-design-hong-kong/" title="web design Hong Kong" target="_blank" rel="noreferrer">
              <svg version="1.1" id="Layer_1" xmlns="http://www.w3.org/2000/svg" x="0px" y="0px"
                viewBox="0 0 16 16" style={{ enableBackground: 'new 0 0 16 16' }} xmlSpace="preserve" height="12px" width="12px" fill="#A1A1A1">
                <g id="XMLID_1_">
                  <polygon id="XMLID_13_" points="8.39,2.61 5.59,2.61 10.56,13.66 13.36,13.66" />
                  <path id="XMLID_12_" d="M14.36,2.61c-0.91,0-1.64,0.74-1.64,1.64c0,0.91,0.74,1.64,1.64,1.64S16,5.15,16,4.25 C16,3.34,15.26,2.61,14.36,2.61z" />
                  <polygon id="XMLID_11_" points="2.8,2.61 0,2.61 4.97,13.66 7.76,13.66" />
                </g>
              </svg>
            </a>
          </li>
        </ul>

      </div>
    </div>
  </>
)

export default Footer
