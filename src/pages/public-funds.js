import React from 'react'
import { Router } from '@gatsbyjs/reach-router'
import PublicFundsTemplate from '../templates/public-funds'

const PublicFundsPage = (props) => {
  const path = '/public-funds/'
  return (
    <Router>
      <PublicFundsTemplate {...props} path={`${path}`} />
    </Router>
  )
}

export default PublicFundsPage
