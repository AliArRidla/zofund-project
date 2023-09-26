import React from 'react'
import classNames from 'classnames'
import { sanitizedData } from '../../../helpers/format-description'

const ContentText = ({ content, location }) => {
  const isNotFound = location?.pathname === '/no-found/'
  const locationPageTerms = location?.pathname === '/terms-conditions/'
  const locationPagePolicy = location?.pathname === '/privacy-policy/'

  const classProse = classNames({
    'prose sub-header text text-center border-muted-medium': true,
    'term-desc': locationPageTerms || locationPagePolicy,
    'no-found': isNotFound,
  })

  const classContainer = classNames({
    'body-font flex justify-center content-center': true,
    'mb-[40px]': !isNotFound,
    'mt-[197px] mb-[40px]': isNotFound,
  })

  return (
    <div
      className={classContainer}>
      <div className='container px-5 md:px-0'>
        <div
          className={classProse}

          dangerouslySetInnerHTML={sanitizedData(content)} />
      </div>
    </div>
  )
}

export default ContentText
