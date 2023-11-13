import { navigate } from 'gatsby'
import api from './api'
import TokenService from './token.service'

const windowGlobal = typeof window !== 'undefined' && window

const login = ({ identifier, password }) => api
  .post('/auth/local', {
    identifier,
    password,
  })
  .then((response) => {
    if (response.data.jwt) {
      TokenService.setUser(response.data)
    }

    return response
  })

const logout = () => {
  TokenService.removeUser()
  navigate('/dashboard/login/', { replace: true })
}

const getCurrentUser = () => {
  if (windowGlobal) {
    return JSON.parse(windowGlobal.localStorage.getItem('user'))
  }
}
const AuthService = {
  login,
  logout,
  getCurrentUser,
}

export default AuthService
