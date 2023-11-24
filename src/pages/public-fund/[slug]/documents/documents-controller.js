/* eslint-disable no-unused-vars */
import _ from 'lodash'
import qs from 'qs'
import React, { useState } from 'react'
import { useQuery } from 'react-query'
import queryString from 'query-string'
import DocumentsView from './documents-view'
import { getProductbySlug } from '../../../../utils'
import { getLocalizedParams } from '../../../../utils/localize'

const DocumentsController = (props) => {
  const {
    location, params, slug, path,
  } = props
  const result = queryString.parse(location.search)
  const { locale } = getLocalizedParams(result)
  // let local
  // if (locale === 'zh-CN') {
  //   local = 'sc'
  // } else if (locale === 'zh-Hant') {
  //   local = 'tc'
  // } else {
  //   local = 'en'
  // }
  // console.log('locale ', local)
  const query = qs.stringify(
    {
      locale,
      filters: {
        slug: {
          $eq: slug,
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
        'document_block_EN',
        'document_block_EN.document',
        'document_block_EN.document.uploadDoc',
        'document_block_tc',
        'document_block_tc.document',
        'document_block_tc.document.uploadDoc',
        'document_block_sc.document',
        'document_block_sc.document.uploadDoc',
        'document_block_sc.document.uploadDoc',
      ],
    },
    {
      encodeValuesOnly: true, // prettify URL
    },
  )

  const {
    data, isLoading, isError, status,
  } = useQuery(
    ['productByDocumnets', query],
    () => getProductbySlug(query),
  )

  const viewProps = {
    data: _.head(data?.product),
    // isLoading,
    // isError,
    // status,
    path,
    slug,
  }
  return <DocumentsView {...viewProps} />
}

export default DocumentsController
