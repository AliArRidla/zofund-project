import api from './api'

const getPrivateFunds = (query) => api.get(`/private-products/?populate=*${query}`)

const getPrivateFundBySlug = (query) => api.get(`/private-products/?${query}`)

const getNAVByProduct = async (queryNav) => {
  if (queryNav !== null) {
    const res = await api.get(`/nav-privates/?${queryNav}`)
    // console.log(queryNav)
    // console.log('apa ', res.data.data)
    return { navs: res.data.data, pagination: res.data.meta.pagination }
  }
}
const UserService = {
  getPrivateFunds,
  getNAVByProduct,
  getPrivateFundBySlug,
}

export default UserService
