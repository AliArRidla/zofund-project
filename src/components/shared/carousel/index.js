// /* eslint-disable no-unused-vars */

// import React, { useState, useEffect } from 'react'
// import Slider from 'react-slick'
// import _ from 'lodash'
// import { useBreakpoint } from '../../../hooks/use-breakpoints'
// // import ButtonCircle from '../button-circle'
// // import ChevronArrow from '../../assets/icons/seasongroup_icons_chevron-down.svg'

// const Carousel = ({
//   inner,
//   arrows,
//   parentLink,
//   data,
//   extraProps,
//   sToShow,
//   sToScroll,
//   sToShowMobile,
//   sToScrollMobile,
//   dotsMobile = false,
//   arrowsMobile = true,
//   centerModeMobile = true,
//   dots,
//   children,
// }) => {
//   const Component = inner
//   const [indexPicture, setIndexPicture] = useState(0)
//   const { breakpoint } = useBreakpoint()
//   const [imageIndex, setImageIndex] = useState(0)

//   useEffect(() => {
//     let width
//     let index
//     switch (true) {
//       case breakpoint <= 425:
//         width = 100 / Math.ceil(data?.length / 1)
//         index = imageIndex
//         break
//       case breakpoint <= 768:
//         width = 100 / Math.ceil(data?.length / 2)
//         index = Math.ceil(imageIndex / 2)
//         break
//       case breakpoint <= 1440:
//         width = 100 / Math.ceil(data?.length / 3)
//         index = Math.ceil(imageIndex / 3)
//         break
//       default:
//         width = 100 / Math.ceil(data?.length / 3)
//         index = Math.ceil(imageIndex / 3)
//         break
//     }

//     setIndexPicture(index)
//   }, [imageIndex, data])

//   const settings = {
//     dots,
//     infinite: false,
//     autoplay: false,
//     speed: 500,
//     centerMode: false,
//     slidesToShow: sToShow || 4,
//     slidesToScroll: sToScroll || 4,
//     arrows,
//     // className: carouselClass,
//     // nextArrow: simple ? <SimpleNextArrow /> : <NextArrow />,
//     // prevArrow: simple ? <SimplePrevArrow /> : <PrevArrow />,
//     beforeChange: (current, next, props) => {
//       setImageIndex(next)
//     },
//     responsive: [
//       {
//         breakpoint: 1025,
//         settings: {
//           slidesToShow: sToShow || 3,
//           slidesToScroll: sToShow || 3,
//           infinite: true,
//           arrows: true,
//           dots: dotsMobile,
//         },
//       },
//       {
//         breakpoint: 768,
//         settings: {
//           slidesToShow: sToShowMobile || 2,
//           slidesToScroll: sToScrollMobile || 2,
//           dots: dotsMobile,
//           swipeToSlide: true,
//           arrows: arrowsMobile,
//         },
//       },
//       {
//         breakpoint: 480,
//         settings: {
//           slidesToShow: sToShowMobile || 1,
//           slidesToScroll: sToScrollMobile || 1,
//           dots: dotsMobile,
//           swipeToSlide: true,
//           arrows: arrowsMobile,
//           centerMode: centerModeMobile,
//           centerPadding: '29px 0px 0px',
//         },
//       },
//     ],
//   }

//   return (
//     <div className="carousel__container w-full">
//       <div className='carousel__box'>
//         <div>
//           <div>
//             <Slider
//               {...settings}>
//               {
//                 children || _.map(data, (props, idx) => (
//                   <div key={idx}>
//                     <div style={{ margin: '0 10px' }}>
//                       <Component
//                         parentLink={parentLink}
//                         {...props}
//                         {...extraProps}
//                       />
//                     </div>
//                   </div>
//                 ))
//               }
//             </Slider>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Carousel
