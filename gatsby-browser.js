/* eslint-disable no-unused-vars */
/**
 * Implement Gatsby's Browser APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-browser/
 */

// You can delete this file if you're not using it
import './src/styles/global.css'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export const shouldUpdateScroll = ({
  routerProps: { location },
  getSavedScrollPosition,
}) => {
  const { noScroll } = location.state || {}
  if (noScroll) {
    return false
  }

  const currentPosition = getSavedScrollPosition(location)
  const queriedPosition = currentPosition || [0, 0]
  window.scrollTo(...queriedPosition)
  return false
}

export { wrapRootElement } from './gatsby-ssr'
