/* eslint-disable import/no-named-as-default-member */
import React, { useState, useEffect } from 'react'
import { navigate } from 'gatsby'
import delve from 'dlv'
import Nav from './nav'
import { useLocale } from '../../../hooks/use-locale'
import { useGlobal } from '../../../hooks/use-global'
import AuthService from '../../../services/auth.service'
import CustomLink from '../../shared/custom-link'
import TopNav from './topNav'
import ButtonMyAccount from './buttonMyAccount'
import ToggleMenuLogin from './toggleMenuLogin'
import ToogleSearch from './toogleSearch'
import useScrollDirection from '../../../hooks/use-scrollDirection'

const Navigation = ({ Navigation: navigation, location }) => {
  const [isOpenToggleMenuLogin, setIsOpenToggleMenuLogin] = useState(false)
  const { global } = useGlobal()
  const scrollDirection = useScrollDirection()
  const isBrowser = typeof window !== 'undefined'
  const { getCurrentUser } = AuthService
  const user = getCurrentUser()
  const [isLogged, setIsLogged] = useState(false)
  const {
    localeList, setLocale, locale,
  } = useLocale()
  const [query, setQuery] = useState(undefined)
  const [onToogleSearch, setOnToogleSearch] = useState(false)

  const handleSearch = (value) => {
    // setQuery(value)
    if (value === false) {
      setQuery(false)
    }
    setQuery(value)
  }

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

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && query) {
      navigate(`/search?query=${query}&lang=${locale || 'en'}`)
      setOnToogleSearch(false)
      closeNav()
    }
  }

  const onToggleNavbar = () => {
    setOnToogleSearch(!onToogleSearch)
    setIsOpenToggleMenuLogin(false)
    if (!onToogleSearch) {
      openNav()
    } else {
      closeNav()
    }
  }

  const onToggleBtnAccount = () => {
    setIsOpenToggleMenuLogin(!isOpenToggleMenuLogin)
    setOnToogleSearch(false)
  }

  useEffect(() => {
    if (user) {
      setIsLogged(true)
    } else {
      setIsLogged(false)
    }
  }, [user])

  return (
    <header className={`text-gray-600 bg-white body-font border-b-2 sticky ${scrollDirection === 'down' ? '-top-[150px]' : 'top-0'} z-50 transition-all duration-500`}>
      <div className="container relative mx-auto flex flex-wrap px-5 pt-5 flex-col md:flex-row items-center">
        <TopNav
          setLocale={setLocale}
          localeList={localeList}
          navigation={navigation}
          locale={locale}
          setOnToogleSearch={onToggleNavbar}
          location={location}
          global={global}
        />
        <div className='flex flex-row justify-between w-full items-end'>
          <Nav
            blockLinks={navigation}
            locale={locale}
            location={location}
          />
          <div className='pb-[22px]'>

            {isLogged ? (
              <div className='relative' onClick={onToggleBtnAccount}>
                <ButtonMyAccount global={global}/>
                { isOpenToggleMenuLogin && (
                  <ToggleMenuLogin global={global}/>
                )}
              </div>)
              : (

                <CustomLink
                  tabindex="0"
                  extraCss={`
                      login-button
                      flex
                      items-center
                      justify-center
                      min-w-[171px]
                      min-h-[43px]
                      block 
                      border-secondary
                      border
                      rounded-sm
                      py-[8px]
                      px-[12px]
                      text-secondary                                    
                      text-lg`}
                  customCss={`${locale === 'en' || '' ? 'btn-text' : 'text-[14px]'} tracking-[1px] font-bold font-inter uppercase block`}
                  href='/dashboard/login'
                  label={delve(global, 'btnTextClientLogin')}
                />

              )}

          </div>
        </div>
      </div>
      {
        onToogleSearch && (
          <ToogleSearch
            handleSearch={handleSearch}
            handleKeyPress={handleKeyPress}
            query={query}
            setQuery={setQuery}
            onToggleNavbar={onToggleNavbar}
            global={global}
          />
        )
      }
    </header>

  )
}

Navigation.defaultProps = {}

export default Navigation
