import React, { Suspense, useEffect } from 'react'
import { Helmet } from 'react-helmet'
import queryString from 'query-string'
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
  // if (isLoading) {
  //   return <Spinner loading={isLoading} />
  // }

  useEffect(() => {
    setLocale(lang || 'en')
  }, [])

  return (
    <Suspense fallback={<Spinner loading={isLoading} />}>
      <Helmet>
        <script
          id="Cookiebot"
          data-culture={lang ? 'zh-CN' : 'en'}
          src="https://consent.cookiebot.com/uc.js"
          data-cbid="f9a100c4-8b31-4a70-87fc-4583ddb7399c"
          data-blockingmode="auto"
          type="text/javascript"
        ></script>
      </Helmet>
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
  )
}

export default Layout
