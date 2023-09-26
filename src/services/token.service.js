const windowGlobal = typeof window !== 'undefined' && window

const getLocalRefreshToken = () => {
  const user = JSON.parse(windowGlobal.localStorage.getItem('user'))
  return user?.jwt
}

const getLocalAccessToken = () => {
  const user = JSON.parse(windowGlobal.localStorage.getItem('user'))
  return user?.jwt
}

const updateLocalAccessToken = (token) => {
  const user = JSON.parse(windowGlobal.localStorage.getItem('user'))
  user.jwt = token
  windowGlobal.localStorage.setItem('user', JSON.stringify(user))
}

const getUser = () => JSON.parse(windowGlobal.localStorage.getItem('user'))

const setUser = (user) => {
  windowGlobal.localStorage.setItem('user', JSON.stringify(user))
}

const removeUser = () => {
  windowGlobal.localStorage.removeItem('user')
}

const TokenService = {
  getLocalRefreshToken,
  getLocalAccessToken,
  updateLocalAccessToken,
  getUser,
  setUser,
  removeUser,
}

export default TokenService
