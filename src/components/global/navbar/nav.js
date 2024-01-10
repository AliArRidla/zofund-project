import _ from 'lodash'
import React, { useEffect, useState } from 'react'
import delve from 'dlv'
import { Link } from 'gatsby'
import NavArrow from '../../../assets/icons/expand_icon.svg'

const BlockLink = ({
  link,
  locale,
  location,
}) => {
  let Block
  const [isOpenSubMenu, setIsOpenSubMenu] = useState(false)
  const handleMouseLeave = () => {
    setIsOpenSubMenu(false)
  }
  const handleMouseEnter = () => {
    setIsOpenSubMenu(true)
  }

  const url = `${delve(link, 'href')}?lang=${locale || 'en'}`
  const slug = location.pathname.replace(/\//g, '')
  let matchUrl = false
  let groupUrl = false
  if (!_.isEmpty(slug)) {
    // eslint-disable-next-line no-unused-vars
    matchUrl = _.startsWith(url, `/${slug}`)
    const groupUrls = _.filter(link.link, (item) => item.href === `/${slug}`)
    // eslint-disable-next-line no-unused-vars
    groupUrl = _.head(groupUrls)
  }

  switch (true) {
    case _.isEmpty(link.link):
      Block = (
        <Link
          className={`
            mr-[40px] 
            tracking-[1px]
            font-medium
            text-[20px]
            leading-5
            pb-[22px] 
            ${matchUrl ? 'pb-[16px] active-link' : ''}`}
          to={`${delve(link, 'href')}?lang=${locale || 'en'}`}
        >
          <p className={`${locale !== 'en' ? 'btn-text !text-[14px]' : 'btn-text'} tracking-[1px] font-medium leading-5 hover:text-secondary ${matchUrl ? 'text-secondary' : ''}`}>
            {delve(link, 'label')}
          </p>
        </Link>
      )
      break

    default:
      Block = (
        <div
          className='relative cursor-pointer z-5'
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className={`pb-[22px] mr-[40px] hover:text-secondary  ${!_.isEmpty(groupUrl) ? 'pb-[19px] !mr-[20px] pr-[20px] active-link' : ''}`}>
            <Link to={`${delve(link.link[0], 'href')}?lang=${locale || 'en'}`}>
              <p className={`flex flex-row ${locale !== 'en' ? 'btn-text !text-[14px]' : 'btn-text'} tracking-[1px] font-medium leading-5 hover:text-secondary relative active-class`}>{delve(link, 'Head')}
                <span className="material-symbols-outlined !flex top-[50%] transform translate-y-[-50%] absolute -right-[25px] hover:text-secondary"><NavArrow width={20} /></span>
              </p>
            </Link>
          </div>
          <div className={isOpenSubMenu ? 'absolute min-w-max pt-[10px] mt-[-20px] z-30' : 'hidden'}>
            <div className='
              bg-muted-light
              px-[30px]
              py-[15px]
              flex flex-col gap-[32px]
              '
            >
              {
                link.link && _.map(link.link, (item) => (
                  <Link
                    key={item.id}
                    to={`${delve(item, 'href')}?lang=${locale || 'en'}`}
                  >
                    <p className={`${locale !== 'en' ? 'btn-text !text-[14px]' : 'btn-text'} tracking-[1.5px] font-medium leading-5 hover:text-secondary hover-underline-animation mb`}>
                      {delve(item, 'label')}
                    </p>
                  </Link>
                ))
              }
            </div>
          </div>
        </div>
      )
      break
  }

  return Block
}

const Nav = ({ blockLinks, locale, location }) => {
  const [menu, setMenu] = useState([])

  useEffect(() => {
    if (blockLinks) {
      const m = _.union(blockLinks?.linkWithChildren, blockLinks?.mainMenuWithoutChildren)
      setMenu(m)
    }
  }, [blockLinks])

  return (
    <nav className="text-xl flex flex-wrap flex-col md:flex-row items-end">
      {menu.map((link, index) => (
        <BlockLink
          key={index}
          link={link}
          locale={locale}
          location={location}
        />
      ))}
    </nav>

  )
}

export default Nav
