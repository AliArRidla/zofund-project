import React from 'react'
import delve from 'dlv'
import CustomLink from '../../shared/custom-link'
import AuthService from '../../../services/auth.service'
import { useLocale } from '../../../hooks/use-locale'

const ToggleMenuLogin = ({ global }) => {
  const locale = useLocale()
  const { logout } = AuthService
  return (

    <div className='flex flex-col absolute -bottom-[94px] z-50'>
      <div className='bg-muted-light'>
        <CustomLink
          extraCss={`
            flex
            items-center
            justify-center
            min-w-[171px]
            min-h-[43px]
            block
            py-[8px]
            px-[12px]
            text-text
            hover:text-secondary
            text-lg`}
          customCss={`${locale.locale === 'en' || '' ? 'text-xs' : 'text-[14px]'} font-medium tracking-[1px] font-inter uppercase block`}
          href='/dashboard/private-funds/'
          label={delve(global, 'btnTextPrivateFund')}
        />
      </div>
      <div className='bg-muted-light' onClick={() => logout()}>
        <CustomLink
          extraCss={`
            flex
            items-center
            justify-center
            min-w-[171px]
            min-h-[43px]
            block
            py-[8px]
            px-[12px]
            text-text
            hover:text-secondary
            text-lg`}
          customCss={`${locale.locale === 'en' || '' ? 'text-xs' : 'text-[14px]'} font-medium tracking-[1px] font-inter uppercase block`}
          href={'/dashboard/login/'}
          label={delve(global, 'btnTextLogout')}
        />
      </div>
    </div>
  )
}

export default ToggleMenuLogin
