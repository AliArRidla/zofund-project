import _ from 'lodash'

const getLocaleVariable = (locale, key) => {
  const keyName = locale === 'en' ? key : `${key}_${_.snakeCase(locale)}`
  return keyName
}

export default getLocaleVariable
