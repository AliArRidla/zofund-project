/* eslint-disable no-param-reassign */
const sortArray = (array) => {
  const result = array?.sort((a, b) => {
    const dateA = new Date(a.attributes.navDate)
    const dateB = new Date(b.attributes.navDate)
    return dateB - dateA
  })
  return result
}

export const groupByYear = (array) => {
  const result = array?.reduce((r, a) => {
    r[a.attributes.navDate.slice(0, 4)] = [
      ...(r[a.attributes.navDate.slice(0, 4)] || []),
      a,
    ]
    return r
  }, {})
  return result
}

export const getLastValue = (array) => {
  const result = array && Object.keys(array).map((key) => array[key][0])
  return result
}

export const getLastNavByYear = (array) => {
  const sortArrayRes = sortArray(array)
  const objByYears = groupByYear(sortArrayRes)
  const getLastValueByYear = getLastValue(objByYears)
  return {
    objByYears,
    getLastValueByYear,
  }
}
