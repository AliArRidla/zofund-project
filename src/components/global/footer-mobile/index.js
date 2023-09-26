import React, { useState, useEffect } from 'react'
import delve from 'dlv'
import _ from 'lodash'
import Accordion from './accordion-menu'
import Columns from './columns'
import CustomLink from '../../shared/custom-link'
import { useGlobal } from '../../../hooks/use-global'
import Img from '../../shared/img'
import AuthService from '../../../services/auth.service'

const FooterMobile = ({
  Footer: footer,
  footerBottomLinks,
  locale,
  Navigation: navigation,
}) => {
  const user = AuthService.getCurrentUser()
  const [menu, setMenu] = useState([])
  const { global } = useGlobal()
  useEffect(() => {
    if (navigation) {
      const m = _.union(
        navigation?.linkWithChildren,
        navigation?.mainMenuWithoutChildren,
      )
      setMenu(m)
    }
  }, [navigation])
  return (
    <><div className='flex items-center flex-col my-12'>
      <div className='container flex flex-wrap justify-between'>
        <div className='w-full md:w-1/4 lg:w-3/12'>
          <Img
            className={'m-0 max-w-[230px] mb-7 pl-[20px]'}
            alt={delve(navigation, 'logo.data.attributes.alt')}
            src={delve(navigation, 'logo.data.attributes.url')} />
          <p className='body-text-com pb-[56px] pl-[20px]'>{delve(footer, 'textUnderLogo')}</p>
          <Accordion data={menu}/>
          {
            _.isEmpty(user) && (

              <div className='px-[20px]'>
                <CustomLink
                  extraCss={`
                          login-button
                          flex
                          items-center
                          justify-center
                          min-w-[171px]
                          min-h-[43px]
                          block 
                          border-secondary
                          border
                          rounded-sm
                          py-[8px]
                          px-[12px]
                          focus:outline-none 
                          text-secondary                                    
                          text-lg`}
                  customCss={'text-xs font-bold font-inter uppercase block'}
                  href='/dashboard/login/'
                  label={delve(global, 'btnTextClientLogin')}
                />
              </div>
            )
          }

        </div>

        <div className='w-1/1 md:w-3/4 lg:w-7/12 px-[20px]'>
          {/* this is footer */}
          <Columns columns={delve(footer, 'footerColumns')} />
          {/* accordion navbar */}
          <div className='w-full flex flex-wrap justify-center mt-8 md:mt-0'>
            <p className='body-text'>{delve(footer, 'disclaimer')}</p>
          </div>
        </div>
      </div>

    </div><div className='flex items-center flex-col mt-12 border-t border-muted-medium'>
      <div className='container flex flex-col-reverse items-center justify-between p-3'>
        <p className='body-text-small'>{delve(footer, 'statement')}</p>
        <ul className='flex flex-wrap'>
          {footerBottomLinks && delve(footerBottomLinks, 'bottomLinks').map((link) => (
            <li
              className="mb-4 mx-4 transition-colors duration-200"
              key={link.id}
            >
              <CustomLink {...link} locale={locale} customCss="body-text-small hover:text-gray-800" />
            </li>
          ))}
        </ul>
      </div>
    </div></>
  )
}

// const sections = (accordionItems, click, setOnToggleNavbar) => _.map(accordionItems, (i, idx) => {
//   const blockContainerClass = classNames({
//     accordionPage__container__menu: true,
//   })

//   const arrowClass = classNames({
//     accordionPage__arrow: true,
//     accordionPage__arrow__active: i.open,
//   })

//   const blockContentClass = classNames({
//     accordionPage__content__menu: true,
//     accordionPage__content__active__menu: i.open,
//   })

//   const subTitleContentClass = classNames({
//     accordionPage__content__subtitle: true,
//     accordionPage__content__subtitle__active: i.isOpenByDefault
//       ? true
//       : i.open,
//   })

//   if (accordionItems.length === 0) return null
//   const propsTitle = {
//     i,
//     click,
//     accordionItems,
//     setOnToggleNavbar,
//   }
//   return (
//     <div className={blockContainerClass} key={idx}>
//       <div className="accordionPage__section pl-[20px]">
//         <TextTitleBar {...propsTitle} />
//         {i.head
//           ? !i.isOpenByDefault && (
//             <div
//               className={arrowClass}
//               onClick={() => click(accordionItems.indexOf(i))}
//             >
//               {/* <DropdownArrow width={30} /> */}
//               <span className="material-symbols-outlined hover:text-secondary pr-5">
//                 keyboard_arrow_down
//               </span>
//             </div>
//           )
//           : null}
//       </div>
//       {/* <div className={blockContentClass}>

//       </div> */}
//       <ul className={blockContentClass}>
//         {i.link?.map((item) => (
//           <li onClick={() => { navigate(item.href) }} key={item.id} className={subTitleContentClass}>
//             <div className={'accordionPage__content__text__menu'}>
//               {item.label}
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// })

// const TextTitleBar = ({
//   i, click, accordionItems,
// }) => (
//   <div
//     style={{
//       cursor: 'pointer',
//     }}
//     onClick={() => (!i.head ? null : click(accordionItems.indexOf(i)))}
//   >
//     {!i.head ? (
//       <Link to={i.href}>
//         <h5 className="accordionPage__section__title__menu hover:text-secondary md:px-0">
//           {i.label}
//         </h5>
//       </Link>
//     ) : (
//       <h5 className="accordionPage__section__title__menu hover:text-secondary md:px-0">
//         {i.head}
//       </h5>
//     )}
//   </div>
// )

// const Accordion = ({ data }) => {
//   const url = typeof window !== 'undefined' ? window.location.href : ''
//   const [accordionItems, setAccordionItems] = useState([])
//   useEffect(() => {
//     const accordion = []
//     data?.forEach((i) => {
//       accordion.push({
//         // title: i.attributes.title,
//         label: i.label,
//         head: i.Head,
//         href: i.href,
//         link: i.link,
//         // content: sanitizedData(i.attributes.content),
//         // open: idx === 0,
//         open: false,
//       })
//     })
//     setAccordionItems(accordion)
//   }, [data, url])
//   function click(i) {
//     // const newAccordion = accordionItems.slice()
//     if (accordionItems[i].open) {
//       const newAccordion = accordionItems.map((accordionItem) => ({
//         ...accordionItem,
//         open: false,
//       }))
//       setAccordionItems(newAccordion)
//     } else {
//       const newAccordion = accordionItems.map((accordionItem) => ({
//         ...accordionItem,
//         open: !!accordionItem[i],
//       }))
//       newAccordion[i].open = !newAccordion[i].open
//       setAccordionItems(newAccordion)
//     }
//   }

//   return (
//     <div className="flex justify-center">
//       <div className="container flex flex-col md:px-0">
//         <div className="accordionPage">{sections(accordionItems, click)}</div>
//       </div>
//     </div>
//   )
// }

export default FooterMobile
