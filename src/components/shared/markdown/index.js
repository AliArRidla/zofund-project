import React from 'react'
import parse from 'html-react-parser'
import delve from 'dlv'
import ReactPlayer from 'react-player'
import { getStrapiMedia } from '../../../utils'
import './markdown.css'

const ParseHTML = ({ html }) => {
  const options = {
    replace: (domNode) => {
      if (domNode.name === 'img') {
        const base64Data = delve(domNode, 'attribs.src')
        if (base64Data.startsWith('data:image/')) {
          // If the src is a base64 data URL, decode it
          const decodedData = atob(base64Data.split(',')[1])
          const mime = base64Data.split(';')[0].slice(5) // Get the mime type from the base64 data
          const blob = new Blob([decodedData], { type: mime })
          const url = URL.createObjectURL(blob)

          return (
            <img
              height={delve(domNode, 'attribs.height')}
              width={delve(domNode, 'attribs.width')}
              className='!my-10 mx-auto'
              src={url}
              alt={delve(domNode, 'attribs.alt')}
              sizes={delve(domNode, 'attribs.sizes')}
            />
          )
        }

        // If it's not a base64 data URL, use the original src
        return (
          <img
            height={delve(domNode, 'attribs.height')}
            width={delve(domNode, 'attribs.width')}
            className='!my-10 mx-auto'
            src={getStrapiMedia(base64Data)}
            alt={delve(domNode, 'attribs.alt')}
            sizes={delve(domNode, 'attribs.sizes')}
          />
        )
      }

      if (domNode.name === 'oembed') {
        return (
          <div className='player-wrapper'>
            <ReactPlayer url={delve(domNode, 'attribs.url')} />
          </div>
        )
      }
    },
  }

  return parse(html, options)
}

export default ParseHTML
