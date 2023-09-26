import React, { useEffect, useState } from 'react'
import _ from 'lodash'
import delve from 'dlv'
import classNames from 'classnames'
import { getStrapiMedia } from '../../../../../utils'
// import IconDownload from '../../../../../assets/icons/download.svg'
import DropdownArrow from '../../../../../assets/icons/dropdwon-arrow.svg'

const TextTitleBar = ({
  i,
  click,
  accordionItems,
}) => (
  <div
    style={{
      cursor: 'pointer',
    }}
    onClick={() => click(accordionItems.indexOf(i))}
  >
    <h4 className="hover:text-secondary px-2 md:px-0">{i.title}</h4>
  </div>
)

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

const sections = (accordionItems, click, documents, productPage) => _.map(accordionItems, (i, idx) => {
  const blockContainerClass = classNames({
    accordionPage__container: true,
  })

  const arrowClass = classNames({
    accordionPage__arrow: true,
    accordionPage__arrow__active: i.open,
  })

  const blockContentClass = classNames({
    accordionPage__content: true,
    accordionPage__content__active: i.open,
  })

  const subTitleContentClass = classNames({
    accordionPage__content__subtitle: true,
    accordionPage__content__subtitle__active: i.isOpenByDefault
      ? true
      : i.open,
  })

  if (accordionItems.length === 0) return null
  const propsTitle = {
    i,
    click,
    accordionItems,
  }

  // console.log('accordion', i.slug)

  return (
    <div className={blockContainerClass} key={i.title + idx}>
      <div className="accordionPage__section">
        <TextTitleBar {...propsTitle} />
        {
          !i.isOpenByDefault && (
            <div
              className={arrowClass}
              onClick={() => click(accordionItems.indexOf(i))}
            >
              <DropdownArrow width={30} />
            </div>
          )
        }
      </div>
      <div className={blockContentClass}>
        <div className={subTitleContentClass}>
          {
            documents[i.slug]?.length > 0 ? _.map(documents[i.slug], (document, idxx) => (
              <DownloadRow
                document={document}
                idx={idxx}
                key={document.id}
              />
            ))
              : <div className='w-full p-3'>
                <span className='body-text-com text-[15px]'>{delve(productPage, 'noDocumentText')}</span>
              </div>
          }
        </div>
      </div>
    </div>
  )
})

const DocumentsMobileView = ({
  data,
  fieldsTable,
  documents,
  productPage,
}) => {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const [accordionItems, setAccordionItems] = useState([])
  useEffect(() => {
    const accordion = []
    fieldsTable?.forEach((i, idx) => {
      const content = _.head(data.filter((document) => {
        const title = document.title.toLowerCase()
        const field = i.field.toLowerCase()
        return title.includes(field)
      }))

      accordion.push({
        title: i.field,
        content: _.get(content, 'children', []),
        open: idx === 0,
        slug: i.slug,
      })
    })
    setAccordionItems(accordion)
  }, [data, url])

  // console.log(documents)

  function click(i) {
    // const newAccordion = accordionItems.slice()
    if (accordionItems[i].open) {
      const newAccordion = accordionItems.map((accordionItem) => ({
        ...accordionItem,
        open: false,
      }))
      setAccordionItems(newAccordion)
    } else {
      const newAccordion = accordionItems.map((accordionItem) => ({
        ...accordionItem,
        open: !!accordionItem[i],
      }))
      newAccordion[i].open = !newAccordion[i].open
      setAccordionItems(newAccordion)
    }
  }
  return (
    <div className='flex justify-center w-full'>

      <div className="accordionPage">
        {sections(accordionItems, click, documents, productPage)}
      </div>

    </div>
  )
}

export default DocumentsMobileView
