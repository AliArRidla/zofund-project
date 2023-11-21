// import _ from 'lodash'

const getLocaleVariable = (locale, key) => {
  let local
  if (locale === 'zh-Hant') {
    local = 'tc'
  } else if (locale === 'zh-CN') {
    local = 'sc'
  } else {
    local = 'en'
  }

  // const keyName = locale === 'en' ? key : `${key}_${_.snakeCase(locale)}`
  const keyName = locale === 'en' ? key : `${key}_${local}`
  // console.log('ini apa : ', `${key}_${_.snakeCase(locale)}`)
  // console.log('ini localenya : ', locale)
  // console.log(keyName)
  return keyName
}

export default getLocaleVariable
