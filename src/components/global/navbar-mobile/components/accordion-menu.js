import React, {
  useEffect,
  useState,
} from 'react'
import _ from 'lodash'
import classNames from 'classnames'
import { Link, navigate } from 'gatsby'
import { useLocale } from '../../../../hooks/use-locale'

const TextTitleBar = ({
  i,
  click,
  accordionItems,
  setOnToggleNavbar,
  titleClass,
  locale,
}) => (
  <div
    style={{
      cursor: 'pointer',
    }}
    onClick={() => (!i.head ? null : click(accordionItems.indexOf(i)))}
  >
    {!i.head ? (
      <Link to={`${i.href}/?lang=${locale}`}>
        <h5
          onClick={() => setOnToggleNavbar(false)}
          className={titleClass}
        >
          {i.label}
        </h5>
      </Link>
    ) : (
      <h5 className={titleClass}>
        {i.head}
      </h5>
    )}
  </div>
)

const sections = (accordionItems, click, setOnToggleNavbar, locale, onGoto) => _.map(accordionItems, (i, idx) => {
  const blockContainerClass = classNames({
    accordionPage__container__menu: true,
  })

  const arrowClass = classNames({
    accordionPage__arrow: true,
    accordionMenu__arrow__active: i.open,
  })

  const titleClass = classNames({
    accordionPage__title__menu: true,
    accordionPage__title__menu__active: i.open,
  })

  const blockContentClass = classNames({
    accordionPage__content__menu: true,
    accordionPage__content__active__menu: i.open,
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
    setOnToggleNavbar,
    titleClass,
    locale,
  }

  return (
    <div className={blockContainerClass} key={idx}>
      <div className="accordionPage__section px-5">
        <TextTitleBar {...propsTitle} />
        {i.head
          ? !i.isOpenByDefault && (
            <div
              className={arrowClass}
              onClick={() => click(accordionItems.indexOf(i))}
            >
              <span className="material-symbols-outlined pr-5">
                keyboard_arrow_down
              </span>
            </div>
          )
          : null}
      </div>
      <ul className={blockContentClass}>
        {i.link?.map((item, index) => (
          <li
            onClick={() => onGoto(item.href)
            }
            key={index}
            className={subTitleContentClass}
          >
            <div className={'accordionPage__content__text__menu mt-[10px]'}>
              {item.label}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
})

const Accordion = ({ data, setOnToggleNavbar }) => {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const { locale } = useLocale()
  const [accordionItems, setAccordionItems] = useState([])
  const onGoto = (href) => {
    setOnToggleNavbar(false)
    navigate(`${href}?lang=${locale}`)
  }
  useEffect(() => {
    const accordion = []
    data?.forEach((i) => {
      accordion.push({
        // title: i.attributes.title,
        label: i.label,
        head: i.Head,
        href: i.href,
        link: i.link,
        // content: sanitizedData(i.attributes.content),
        open: false,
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
    <div className="flex justify-center">
      <div className="container flex flex-col md:px-0 ">
        <div className="accordionPage">
          {sections(accordionItems, click, setOnToggleNavbar, locale, onGoto)}
        </div>
      </div>
    </div>
  )
}

export default Accordion
