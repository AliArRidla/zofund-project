import React from 'react'
import { Router } from '@gatsbyjs/reach-router'

import PageTemplate from '../templates/page'

const Page = (props) => (
  <Router>
    <PageTemplate {...props} path={'/:slug'} />
  </Router>
)

export default Page
