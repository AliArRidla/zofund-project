/* eslint-disable no-unused-vars */
import _ from 'lodash'
import qs from 'qs'
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import DocumentsView from './documents-view'
import AuthService from '../../../../services/auth.service'
import UserService from '../../../../services/user.service'
import { getLocalizedParams } from '../../../../utils/localize'

const DocumentsController = (props) => {
  const {
    location, params, slug, path,
  } = props
  const uri = _.head(path.split(':'))
  const { getCurrentUser } = AuthService
  const { getPrivateFundBySlug } = UserService
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)

  const query = qs.stringify(
    {
      locale,
      filters: {
        slug: {
          $eq: slug,
        },
        users_permissions_users: {
          id: {
            $eq: _.get(getCurrentUser(), 'id'),
          },
        },
      },
      fields: [
        'name',
        'assetsClass',
        'fundType',
        'fundType_sc',
        'fundType_tc',
        'domicile',
        'slug',
        'name_sc',
        'name_tc',
        'domicile_sc',
        'domicile_tc',
      ],
      populate: [
        'document_block_private_EN',
        'document_block_private_EN.document',
        'document_block_private_EN.document.uploadDoc',
        'document_block_private_sc',
        'document_block_private_sc.document',
        'document_block_private_sc.document.uploadDoc',
        'document_block_private_tc',
        'document_block_private_tc.document',
        'document_block_private_tc.document.uploadDoc',
      ],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const {
    data, isLoading, isError, status,
  } = useQuery(
    ['productPrivateByDocumnets', query],
    () => getPrivateFundBySlug(query),
  )

  const viewProps = {
    data: _.head(_.get(data, 'data.data')),
    isLoading,
    isError,
    status,
    path,
    slug,
    uri,
  }
  return <DocumentsView {...viewProps} />
}

export default DocumentsController
