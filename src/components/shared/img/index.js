import React from 'react'
import { getStrapiMedia } from '../../../utils'

const Img = ({
  src, alt, className,
}) => (
  <img
    className={className || ''}
    alt={alt || ''}
    src={getStrapiMedia(src)} />
)

export default Img
