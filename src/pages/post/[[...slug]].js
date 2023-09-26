import React from 'react'
import { Router } from '@gatsbyjs/reach-router'

import PageTemplate from '../../templates/post'

const Page = (props) => (
  <Router>
    <PageTemplate {...props} path={'post/:slug'} />
  </Router>
)

export default Page
