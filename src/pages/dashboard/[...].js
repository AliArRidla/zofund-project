import React from 'react'
import { Router } from '@gatsbyjs/reach-router'
import PrivateFunds from '../../private/private-funds'
import PrivateFund from '../../private/private-fund/[[...slug]]/overview'
import PrivatePorfolio from '../../private/private-fund/[[...slug]]/porfolio'
import PrivateDocuments from '../../private/private-fund/[[...slug]]/documents'
import PrivatePerformace from '../../private/private-fund/[[...slug]]/performance'
import PrivateRoute from '../../components/PrivateRoute'
import Login from '../../private/login/index.tsx'

const DashboardPage = () => {
  const path = '/dashboard/'

  return (
    <Router basepath={path}>
      <PrivateRoute
        path="private-fund/:slug/performance/"
        component={PrivatePerformace}
      />
      <PrivateRoute
        path="private-fund/:slug/documents/"
        component={PrivateDocuments}
      />
      <PrivateRoute
        path="private-fund/:slug/porfolio/"
        component={PrivatePorfolio}
      />
      <PrivateRoute
        path="private-fund/:slug/overview/"
        component={PrivateFund}
      />
      <PrivateRoute path="private-funds/" component={PrivateFunds} />
      <Login path="login/" />
    </Router>
  )
}

export default DashboardPage
