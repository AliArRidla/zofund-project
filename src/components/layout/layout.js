import React, { Suspense, useEffect } from 'react'
import queryString from 'query-string'
import { has } from 'lodash'
import { Helmet } from 'react-helmet'
import { useGlobal } from '../../hooks/use-global'
import { useLocale } from '../../hooks/use-locale'
import Spinner from '../shared/spinner'
import { useBreakpoint } from '../../hooks/use-breakpoints'
// import { useBreakpoint } from 'gatsby-plugin-breakpoints'
import Navbar from '../global/navbar'
// eslint-disable-next-line import/no-cycle
import NavbarMobile from '../global/navbar-mobile'
import Footer from '../global/footer'
import FooterMobile from '../global/footer-mobile'
import './layout.css'

const Layout = ({ children, location }) => {
  const { lang } = queryString.parse(location?.search)
  const { global, isLoading } = useGlobal()
  const { setLocale, locale } = useLocale()
  const { breakpoint } = useBreakpoint()
  const cookieBotLangs = {
    'zh-CN': 'zh',
    'zh-Hant': 'zh-hant',
  }
  const cookiebotLang = has(cookieBotLangs, lang) ? cookieBotLangs[lang] : 'en'

  useEffect(() => {
    setLocale(lang || 'en')
  }, [])

  return (
    <>
      <Helmet>
        <script
          id="Cookiebot"
          src="https://consent.cookiebot.com/uc.js"
          data-culture={cookiebotLang}
          data-cbid={process.env.GATSBY_COOKIE_BOT_ID}
          data-blockingmode="auto"
          type="text/javascript"
          async
        ></script>
      </Helmet>
      <Suspense fallback={<Spinner loading={isLoading} />}>
        {breakpoint <= 767 ? (
          <>
            <NavbarMobile {...global} location={location} />
          </>
        ) : (
          <>
            <Navbar {...global} location={location} />
          </>
        )}
        <div>
          <main className="overflow-hidden big-container mx-auto">{children}</main>
        </div>
        {breakpoint <= 767 ? (
          <FooterMobile {...global} location={location} locale={locale} />
        ) : (
          <>
            <Footer {...global} location={location} locale={locale} />
          </>
        )}

      </Suspense>
    </>
  )
}

export default Layout
