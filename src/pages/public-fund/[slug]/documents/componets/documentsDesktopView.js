import React, {
  useEffect,
  useState,
} from 'react'
import _ from 'lodash'
import delve from 'dlv'
import scrollTo from 'gatsby-plugin-smoothscroll'
import { getStrapiMedia } from '../../../../../utils'
import './document-styles.css'
import { useLocale } from '../../../../../hooks/use-locale'

const DownloadRow = ({
  document,
  idx,
}) => {
  const link = getStrapiMedia(_.get(document, 'uploadDoc.data[0].attributes.url'))
  return (
    <div
      key={document.id}
      className={`${idx % 2 === 0 ? 'bg-muted-light' : 'bg-white'} w-full p-3`}
    >
      <a
        href={link}
        target='_blank'
        alt="downlad document"
        // rel='noreferrer'
        className={'body-text-com flex items-center justify-between cursor-pointer'} rel="noreferrer"
      >
        <div className='flex flex-col'>
          <span className='body-text-com'>{document.name}</span>
          <span className='date'>{document.recordDate}</span>
        </div>
        {/* <IconDownload color={'#A38A68'} /> */}
        <span className="material-symbols-outlined text-secondary pr-14">
          download
        </span>
      </a>
    </div>

  )
}

const getAnchor = (str) => str.replace(/\s+/g, '-').toLowerCase()
// make React a menu to left side sticky and scroll to the section

const DocumentsDesktopView = ({
  productPage,
  documents,
}) => {
  const isBrowser = typeof window !== 'undefined'
  const refContainer = React.useRef(null)
  const [sidebarTop, setSidebarTop] = useState(undefined)
  const locale = useLocale()
  const isSticky = () => {
    if (isBrowser) {
      const chatEl = document.querySelector('.sidebar')
      const scrollTop = window.scrollY
      if (scrollTop >= sidebarTop + 50 && (scrollTop + 250) <= (sidebarTop + refContainer.current.offsetHeight)) {
      // if (scrollTop >= sidebarTop + 50) {
        chatEl.classList.add('is-sticky')
      } else {
        chatEl.classList.remove('is-sticky')
      }
    }
  }

  useEffect(() => {
    if (isBrowser) {
      const chatEl = document.querySelector('.sidebar').getBoundingClientRect()
      setSidebarTop(chatEl.top)
    }
  }, [])

  useEffect(() => {
    if (!sidebarTop || !isBrowser) return

    window.addEventListener('scroll', isSticky)
    return () => {
      window.removeEventListener('scroll', isSticky)
    }
  }, [sidebarTop])

  // console.log('public', documents)
  // console.log(locale)
  // console.log(locale.locale === 'zh-CN')
  return (
    <div className='relative flex flex-row w-full mx-auto'>
      <div className='w-3/12'>
        <table className='w-[234px] border-collapse sidebar bg-white'>
          <tbody>
            {
              productPage && _.map(delve(productPage, 'documentsType.fieldsTable', []), (item) => (
                <tr key={item.id} className="border border-muted-medium border-collapse hover:bg-secondary text-muted-text hover:text-white cursor-pointer">
                  <td className='p-4' onClick={() => scrollTo(`#${getAnchor(item.field)}`, 'center')}>
                    <span className={`${locale.locale !== 'en' ? 'btn-text !text-[14px]' : 'btn-text'} `}>{item.field}</span>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
      <div className='flex flex-col w-9/12' ref={
        refContainer
      }>
        {
          productPage && _.map(delve(productPage, 'documentsType.fieldsTable', []), (item) => (
            <div
              key={item.id}
              className='mb-[90px] w-full block'
              id={getAnchor(item.field)}
            >
              <h4 className='text-2xl font-light mb-4'>{item.field}</h4>
              <div className='flex flex-col'>
                {
                  documents[item.slug]?.length > 0 ? _.map(documents[item.slug], (document, idx) => (
                    <DownloadRow
                      document={document}
                      idx={idx}
                      key={document.id}
                    />
                  ))
                    : <p className='body-text-com'>{delve(productPage, 'noDocumentText')}</p>
                }
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default DocumentsDesktopView
