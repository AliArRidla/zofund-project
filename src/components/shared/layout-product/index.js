import classNames from 'classnames'
import _ from 'lodash'
import React from 'react'
import CustomLink from '../custom-link'
import HeaderProduct from '../header-product'
import { Cta } from '../../blocks'
import { useLocale } from '../../../hooks/use-locale'

const LayoutProduct = ({
  children,
  data,
  productPage,
  slug,
  path,
  uri = '/public-fund/',
  urlGoBack,
}) => {
  const { locale } = useLocale()

  const getClassBtn = (link) => {
    const linkUrl = _.last(link.href.split('/'))
    if (uri === '/public-fund/') {
      const pathName = _.head(path?.match(/\/\w+$/g))
      if (_.isEmpty(pathName) && link.href === '/') {
        return classNames({
          'border-b-[3px] w-full border-secondary py-2': true,
        })
      }
      return classNames({
        'border-b-[3px] w-full border-secondary py-2': pathName === link.href,
      })
    }

    return classNames({
      'border-b-[3px] w-full border-secondary py-2':
        path.split('/')[2] === linkUrl,
    })
  }

  const getClassText = (link) => {
    if (uri === '/public-fund/') {
      const pathName = _.head(path?.match(/\/\w+$/g))
      if (_.isEmpty(pathName) && link.href === '/') {
        return classNames({
          '!text-secondary ': true,
        })
      }
      return classNames({
        '!text-secondary': pathName === link.href,
      })
    }
    const linkUrl = _.last(link.href.split('/'))
    return classNames({
      '!text-secondary': path.split('/')[2] === linkUrl,
    })
  }

  // console.log(locale)
  // console.log('layout', data)

  return (
    <div className="flex flex-col justify-content">
      <HeaderProduct
        data={data}
        productPage={productPage}
        locale={locale}
        urlGoBack={urlGoBack}
      />
      <div className="container mx-auto grid grid-cols-2 md:flex md:flex-row flex-wrap py-[50px] md:justify-center gap-4 md:gap-[70px] px-5 ">
        {_.map(_.get(productPage, 'linkPageProductDetail'), (link, idx) => (
          <div key={idx} className="flex justify-center mb-5">
            <button className={getClassBtn(link)}>
              <CustomLink
                {...link}
                locale={locale}
                isExternal={false}
                href={`${uri}${slug}${link.href}`}
                customCss={`font-medium leading-7 tracking-[1px] text-text-primary ${getClassText(
                  link,
                )} ${locale !== 'en' ? 'btn-text text-[14px]' : 'btn-text'}`}
              />
            </button>
          </div>
        ))}
      </div>
      {children}
      {/* <div className='container mx-auto md:flex md:flex-row flex-wrap md:justify-center px-5'>
        <p className='body-3 text-muted-tag'>
          {_.get(productPage, 'investmentRisk')}
        </p>
      </div> */}
      <Cta detailProduct={true} {...productPage?.cta} />
    </div>
  )
}

export default LayoutProduct
