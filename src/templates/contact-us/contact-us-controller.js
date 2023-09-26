import React from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import ContactUsView from './contact-us-view'
import { getContact } from '../../utils'
import { getLocalizedParams } from '../../utils/localize'

const ContactusController = ({ location }) => {
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)

  const {
    data, isLoading, isError, status,
  } = useQuery(
    [
      'contact',
      { locale },
    ],
    getContact,
  )

  const viewprops = {
    data: data?.contact,
    isLoading,
    isError,
    status,
  }
  return (
    <ContactUsView {...viewprops} />
  )
}

export default ContactusController
