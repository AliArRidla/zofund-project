// eslint-disable-next-line import/no-cycle
import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import _ from 'lodash'
import { navigate } from 'gatsby'
import classNames from 'classnames'
import TopNav from './topNav'
import { useLocale } from '../../../hooks/use-locale'
import useScrollDirection from '../../../hooks/use-scrollDirection'

const NavbarMobile = ({ Navigation: navigation, location }) => {
  const {
    localeList, setLocale,
  } = useLocale()
  const isBrowser = typeof window !== 'undefined'
  const scrollDirection = useScrollDirection()
  const [query, setQuery] = useState(undefined)
  const [menu, setMenu] = useState([])
  const { locale } = useLocale()
  const [toggleNavbar, setOnToggleNavbar] = useState(false)
  const [toggleSearch, setOnToggleSearch] = useState(false)

  const openNav = () => {
    if (isBrowser) {
      document.documentElement.className = 'hidden-html'
    }
  }
  const closeNav = () => {
    if (isBrowser) {
      document.documentElement.className = ''
    }
  }

  const handleSearch = (value) => {
    setQuery(value)
  }
  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && query) {
      navigate(`/search?query=${query}&lang=${locale || 'en'}`)
      setOnToggleNavbar(false)
      setOnToggleSearch(false)
      closeNav()
    }
  }

  const onToggleNavbar = () => {
    setOnToggleNavbar(!toggleNavbar)
    setOnToggleSearch(false)
    if (!toggleNavbar) {
      openNav()
    } else {
      closeNav()
    }
  }

  const onToggleSearch = () => {
    setOnToggleNavbar(false)
    setOnToggleSearch(!toggleSearch)
    if (!toggleSearch) {
      openNav()
    } else {
      closeNav()
    }
  }

  const changeLocale = (loc) => {
    navigate(`${delve(location, 'pathname', '')}?lang=${loc.code}`)
    setLocale(loc.code)
    setOnToggleNavbar(!toggleNavbar)
    if (isBrowser) {
      document.documentElement.className = ''
    }
  }

  const goTo = (href) => {
    navigate(href)
    setOnToggleNavbar(false)
    if (isBrowser) {
      document.documentElement.className = ''
    }
  }

  const closeMenu = () => {
    setOnToggleSearch(false)
    setOnToggleNavbar(false)
    if (isBrowser) {
      document.documentElement.className = ''
    }
  }

  useEffect(() => {
    if (navigation) {
      const m = _.union(
        navigation?.linkWithChildren,
        navigation?.mainMenuWithoutChildren,
      )
      setMenu(m)
    }
  }, [navigation])

  const headerClass = classNames({
    'text-gray-600 bg-white body-font border-b sticky z-50 transition-all duration-500 -top-[80px]': true,
    '!top-0': scrollDirection !== 'down' || toggleNavbar || toggleSearch,
  })

  return (
    <header className={headerClass}>
      <div className="container mx-auto flex flex-wrap flex-col md:flex-row items-center">
        <TopNav
          setLocale={setLocale}
          localeList={localeList}
          menu={menu}
          navigation={navigation}
          locale={locale}
          toggleNavbar={toggleNavbar}
          toggleSearch={toggleSearch}
          query={query}
          changeLocale={changeLocale}
          goTo={goTo}
          closeMenu={closeMenu}
          onToggleNavbar={onToggleNavbar}
          onToggleSearch={onToggleSearch}
          handleSearch={handleSearch}
          handleKeyPress={handleKeyPress}
        />
      </div>
    </header>

  )
}

NavbarMobile.defaultProps = {}

export default NavbarMobile
