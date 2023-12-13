import React from 'react'
import delve from 'dlv'
import { useLocale } from '../../../hooks/use-locale'
import NavArrow from '../../../assets/icons/expand_more_icon.svg'

const ButtonMyAccount = ({
  global,
}) => {
  const locale = useLocale()
  return (
    <div className='flex relative w-full cursor-pointer'>
      <div
        className='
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
          text-lg'>
        <span className={`${locale.locale === 'en' || '' ? 'btn-text' : 'text-[14px] btn-text'} font-medium tracking-[1px] font-inter uppercase block`}>
          {delve(global, 'btnTextMyAccount')}
        </span>
      </div>
      <span
        className="
        material-symbols-outlined
        absolute
        top-[50%]
        transform
        -translate-y-1/2
        right-0
        text-secondary pr-2"
      >
        <NavArrow width={15} />
      </span>

    </div>
  )
}

export default ButtonMyAccount
