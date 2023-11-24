/* eslint-disable max-len */
import pluralize from 'pluralize'
import _ from 'lodash'
import delve from 'dlv'
import axios from 'axios'

const config = {
  headers: {
    // Accept: 'application/json',
    'Content-Type': 'application/json',
    'X-Content-Type-Options': 'nosniff',
  },
}

function removeLanguageCodeSuffix(str) {
  return str.replace(/-(zh-CN|zh-Hant)\/?$/, '')
}

export function getStrapiMedia(url) {
  if (url == null) {
    return null
  }
  if (url.startsWith('http') || url.startsWith('//')) {
    return url
  }
  return `${process.env.GATSBY_API_URL || 'http://localhost:1337'}${url}`
}

export function getStrapiURL(path) {
  const url = process.env.GATSBY_API_URL || 'http://localhost:1337'

  return `${url}/api${path}`
}

export async function getData({
  slug, locale, apiID, kind,
}) {
  if (kind === 'collectionType' && !_.isEmpty(slug)) {
    const slugLocale = locale === 'en' ? slug : `${slug}-${locale}`
    const apiUrl = `/${pluralize(
      apiID,
    )}?filters[slug][$eq]=${slugLocale}&locale=${locale}&populate[blocks][populate]=members.picture,header,buttons.link,banner,backgroundImage,faq,cards,images,image,btnLinks,yearTextMilestone,yearTextMilestone.picture,achievementItems,link&populate=localizations&populate[seo][populate]=metaSocial.image`

    const result = await axios.get(getStrapiURL(apiUrl), config)
    return delve(result, 'data')
  }
}

/* ######## Articles API ###### */

export async function getArticles(key) {
  const localeCode = key.queryKey[1].locale
  const pageNumber = key.queryKey[2].page
  const { perPage } = key.queryKey[3]
  // const { tag } = key.queryKey[4]
  // const { assetClass } = key.queryKey[5]
  let { tag } = key.queryKey[4]
  let { assetClass } = key.queryKey[5]

  const start = +pageNumber === 1 ? 0 : (+pageNumber - 1) * perPage

  let baseUrl = getStrapiURL(
    `/posts/?sort=date%3Adesc&pagination[limit]=${perPage}&pagination[start]=${start}&pagination[withCount]=true&populate=*`,
  )

  if (tag) {
    tag = _.replace(tag, /-zh-CN|-zh-Hant/g, '')
    if (localeCode && localeCode !== 'en') {
      const trimmedLocaleCode = _.trim(localeCode)
      baseUrl = `${baseUrl}&filters[tag][slug][$eq]=${tag}-${trimmedLocaleCode}`
    } else {
      baseUrl = `${baseUrl}&filters[tag][slug][$eq]=${tag}`
    }
  }

  if (assetClass) {
    assetClass = _.replace(assetClass, /-zh-CN|-zh-Hant/g, '')
    if (localeCode && localeCode !== 'en') {
      const trimmedLocaleCode = _.trim(localeCode)
      baseUrl = `${baseUrl}&filters[assets_class][slug][$eq]=${assetClass}-${trimmedLocaleCode}`
    } else {
      baseUrl = `${baseUrl}&filters[assets_class][slug][$eq]=${assetClass}`
    }
  }

  if (localeCode) {
    const trimmedLocaleCode = _.trim(localeCode)
    baseUrl = `${baseUrl}&locale=${trimmedLocaleCode}`
  }
  const { data } = await axios.get(baseUrl, config)

  return {
    articles: data.data,
    pagination: data.meta.pagination,
  }
}

/* ######## Article detail API ###### */

export async function getArticle(key) {
  const localeCode = key.queryKey[1].locale
  const slug = removeLanguageCodeSuffix(key.queryKey[2].slug)
  const urlSlug = localeCode === 'en' ? slug : `${slug}-${localeCode}`

  let baseUrl = getStrapiURL(
    `/post/${urlSlug}?populate=*`,
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)

  return { article: data.data, related: data.related }
}

/* ######## Teams API ###### */

export async function getTeams(key) {
  const localeCode = key.queryKey[1].locale

  let baseUrl = getStrapiURL(
    '/teams?populate=deep',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)

  return { teams: data.data, count: data.meta.pagination.total }
}

/* ######## Adwards API ###### */

export async function getAwards(key) {
  const localeCode = key.queryKey[1].locale

  let baseUrl = getStrapiURL(
    '/awards?fields=year,Issuing_Party,Title,Holder&pagination[pageSize]=200',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)

  return { awards: data.data, count: data.meta.pagination.total }
}

/* ######## Carrers API ###### */

export async function getCareers(key) {
  const localeCode = key.queryKey[1].locale
  const pageNumber = key.queryKey[2].page
  const { perPage } = key.queryKey[3]

  const start = +pageNumber === 1 ? 0 : (+pageNumber - 1) * perPage

  let baseUrl = getStrapiURL(
    `/careers/?pagination[limit]=${perPage}&pagination[start]=${start}&pagination[withCount]=true&populate=*`,
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)

  return { articles: data.data, count: data.meta.pagination.total }
}

/* ######## Company news API ###### */

export async function getCompanyNews(key) {
  const localeCode = key.queryKey[1].locale
  const pageNumber = key.queryKey[2].page
  const { perPage } = key.queryKey[3]

  const start = +pageNumber === 1 ? 0 : (+pageNumber - 1) * perPage

  let baseUrl = getStrapiURL(
    `/company-news?sort=date%3Adesc&pagination[limit]=${perPage}&pagination[start]=${start}&pagination[withCount]=true&populate=*`,
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }
  const { data } = await axios.get(baseUrl, config)

  return { companyNews: data.data, count: data.meta.pagination.total }
}

/* ######## Home Page API ###### */

export async function getHome(key) {
  const localeCode = key.queryKey[1].locale

  let baseUrl = getStrapiURL(
    '/home?populate=deep',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)

  return { home: data.data }
}

/* ######## Login Page API ###### */

export async function getLoginPage(key) {
  const localeCode = key.queryKey[1].locale

  let baseUrl = getStrapiURL(
    '/login-page?populate=deep',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)

  return data.data
}

export async function getTags(key) {
  const localeCode = key.queryKey[1].locale

  // let baseUrl = getStrapiURL(
  //   '/tags?fields[0]=tagName,slug',
  // )

  let baseUrl = getStrapiURL(
    '/tags?',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)
  return { tags: data.data }
}

export async function getAssets(key) {
  const localeCode = key.queryKey[1].locale
  let baseUrl = getStrapiURL(
    '/assets-classes?fields[0]=assetName,slug',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }

  const { data } = await axios.get(baseUrl, config)
  return { assets: data.data }
}

/* ######## Contact Page API ###### */

export async function getContact(key) {
  const localeCode = key.queryKey[1].locale

  let baseUrl = getStrapiURL(
    '/contact?populate=deep',
  )

  if (localeCode) {
    baseUrl = `${baseUrl}&locale=${localeCode}`
  }
  const { data } = await axios.get(baseUrl, config)

  return { contact: data.data }
}

/* ######## Products API ###### */

// getProducts is the function called everytime we need to fetch products
export async function getProducts(query) {
  const baseUrl = getStrapiURL(
    `/products/?${query}`,
  )

  const { data } = await axios.get(baseUrl, config)

  return { products: data.data, pagination: data.meta.pagination }
}

export async function getProductbySlug(query) {
  const baseUrl = getStrapiURL(
    `/products/?${query}`,
  )
  console.log('query', baseUrl)
  const { data } = await axios.get(baseUrl, config)
  return { product: data.data }
}

export async function getNavbySubFundCode(queryNav, extra) {
  if (!queryNav.queryKey[1]) return { navs: [] }
  let url = ''
  if (!extra) {
    url = `/navs/?${queryNav?.queryKey[1]}`
  } else {
    url = `/navs/?${queryNav?.queryKey[1]}&${extra}`
  }
  const baseUrl = getStrapiURL(url)
  const { data } = await axios.get(baseUrl, config)

  return { navs: data.data, pagination: data.meta.pagination }
}

export async function getLastNavValue(url) {
  const baseUrl = getStrapiURL(url)
  const { data } = await axios.get(baseUrl, config)
  return data.data
}

/* ######## Search API ###### */

export async function getSearchResults(key) {
  const { search, locale } = key
  const baseUrl = getStrapiURL(
    `/search/?search=${search}&populate=*&locale=${locale}`,
  )

  const { data } = await axios.get(baseUrl, config)

  return { search: data.data, total: data.total }
}
