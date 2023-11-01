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
        'fundType_zh_cn',
        'fundType_zh_hant',
        'domicile',
        'slug',
        'name_zh_cn',
        'name_zh_hant',
        'domicile_zh_cn',
        'domicile_zh_hant',
      ],
      populate: [
        'document_block_private_EN',
        'document_block_private_EN.document',
        'document_block_private_EN.document.uploadDoc',
        'document_block_private_zh_CN',
        'document_block_private_zh_CN.document',
        'document_block_private_zh_CN.document.uploadDoc',
        'document_block_private_zh_Hant',
        'document_block_private_zh_Hant.document',
        'document_block_private_zh_Hant.document.uploadDoc',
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
