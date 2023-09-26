/* eslint-disable no-unused-vars */
import _ from 'lodash'

// const slugify = (str) => str
//   .toLowerCase()
//   .trim()
//   .replace(/[^\w\s-]/g, '')
//   .replace(/[\s_-]+/g, '-')
//   .replace(/^-+|-+$/g, '')

const getOptions = (options) => _.reduce(options, (result, value) => {
  result.push({
    value: value.name,
    label: value.name,
    slug: value.slug,
    id: value.id,
  })
  return result
}, [])

export default getOptions
