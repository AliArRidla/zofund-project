import _ from 'lodash'
import React, { useState, useEffect } from 'react'
import classNames from 'classnames'
import DropdownArrow from '../../../assets/icons/dropdwon-arrow.svg'
import './accordion-style.css'
import { sanitizedData } from '../../../helpers/format-description'

const TextTitleBar = ({
  i,
  click,
  accordionItems,
}) => (
  <div
    className="pr-7"
    style={{
      cursor: 'pointer',
    }}
    onClick={() => click(accordionItems.indexOf(i))}
  >
    <h5 className=" hover:underline md:px-0">{i.title}</h5>
    {i.date && (
      <p className="tag text-text-tag leading-[27px] font-normal text-[13px] tracking-[0px]">{i.date}</p>
    )}
  </div>
)

const sections = (accordionItems, click) => _.map(accordionItems, (i, idx) => {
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
        <div
          className={`${subTitleContentClass} prose prose-sm max-w-none text-[15px] text-text-primary leading-[24px]`}
          dangerouslySetInnerHTML={i.content}
        />
      </div>
    </div>
  )
})

const Accordion = ({
  data,
}) => {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const [accordionItems, setAccordionItems] = useState([])
  useEffect(() => {
    const accordion = []
    data?.forEach((i, idx) => {
      accordion.push({
        title: i.attributes.title,
        date: i.attributes.date || undefined,
        content: sanitizedData(i.attributes.content),
        open: idx === 0,
      })
    })
    setAccordionItems(accordion)
  }, [data, url])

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
    <div className='flex justify-center'>
      <div className='container flex flex-col px-5 md:px-0'>
        <div className="accordionPage">
          {sections(accordionItems, click)}
        </div>
      </div>
    </div>
  )
}

export default Accordion
