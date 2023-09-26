import isEmpty from 'lodash/isEmpty'
import React from 'react'
import { navigate } from 'gatsby'
import AuthService from '../services/auth.service'

const PrivateRoute = ({
  component: Component, location, search, ...rest
}) => {
  const { getCurrentUser } = AuthService
  if (isEmpty(getCurrentUser()) && location.pathname !== '/dashboard/login/') {
    navigate(`/dashboard/login/${location.search}`)
    return null
  }
  const propsPrivateRoute = {
    ...rest,
    location,
  }
  return <Component {...propsPrivateRoute} />
}

export default PrivateRoute
