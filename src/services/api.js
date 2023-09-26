import axios from 'axios'
import TokenService from './token.service'

async function getRefresTokken() {
  const config = {
    withCredentials: true,
    headers: {
      // 'Access-Control-Allow-Credentials': true,
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-Content-Type-Options': 'nosniff',
    },
  }
  const result = await axios.post(`${process.env.GATSBY_API_URL}/api/token/refresh`, {
    refreshToken: TokenService.getLocalRefreshToken(),
  }, config)

  return result
}

const instance = axios.create({
  baseURL: `${process.env.GATSBY_API_URL}/api`,
  withCredentials: true,
  headers: {
    // 'Access-Control-Allow-Credentials': true,
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

instance.interceptors.request.use(
  (config) => {
    const conf = config
    const token = TokenService.getLocalAccessToken()
    if (token) {
      conf.headers.Authorization = `Bearer ${token}`
    }
    return conf
  },
  (error) => Promise.reject(error),
)

instance.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalConfig = err.config
    if (originalConfig.url !== '/auth/local' && err.response) {
      //     Access Token was expired
      if (err.response.status === 401 && !originalConfig.retry) {
        originalConfig.retry = true

        try {
          const rs = await getRefresTokken()
          // console.log('🚀 ~ file: api.js:54 ~ rs:', rs)

          const { jwt } = rs.data
          TokenService.updateLocalAccessToken(jwt)

          return instance(originalConfig)
        } catch (_error) {
          return Promise.reject(_error)
        }
      }
    }

    return Promise.reject(err)
  },
)

export default instance
