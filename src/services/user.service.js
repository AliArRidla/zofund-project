import api from './api'

const getPrivateFunds = (query) => api.get(`/private-products/?populate=*${query}`)

const getPrivateFundBySlug = (query) => api.get(`/private-products/?${query}`)

const getNAVByProduct = async (queryNav) => {
  const res = await api.get(`/nav-privates/?${queryNav}`)
  return { navs: res.data.data, pagination: res.data.meta.pagination }
}

const UserService = {
  getPrivateFunds,
  getNAVByProduct,
  getPrivateFundBySlug,
}

export default UserService
