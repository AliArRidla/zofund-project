import React from 'react'
// import { navigate } from 'gatsby'
import delve from 'dlv'
import AuthService from '../../../../services/auth.service'
import CustomLink from '../../../shared/custom-link'

const LoginModule = ({
  closeMenu, global, onToggleNavbar,
}) => {
  const { getCurrentUser, logout } = AuthService
  const user = getCurrentUser()

  const handleLogout = () => {
    logout()
    onToggleNavbar()
  }

  const handleLogin = () => {
    closeMenu()
    // navigate('/dashboard/login/')
  }
  return (
    <div>
      {
        !user ? (
          <CustomLink
            onClick={() => handleLogin()}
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
              mx-5
              py-[8px]
              px-[12px]
              focus:outline-none 
              text-secondary                                    
              text-lg`}
            customCss={'text-xs font-bold font-inter uppercase block tracking-[1px]'}
            href='/dashboard/login/'
            label={delve(global, 'btnTextClientLogin')}
          />
        ) : (
          <div
            className='border-t border-muted-meddium py-7 px-5
           '>
            <p className='tag font-medium tracking-[1.5px] text-muted-tag mb-2'>{delve(global, 'btnTextMyAccount')}</p>
            <div className=''>
              <CustomLink
                onClick={() => handleLogin()}
                extraCss={`
                  flex
                  items-center
                  justify-left
                  min-w-[171px]
                  min-h-[60px]
                  block
                  py-[8px]
                  text-primary
                  hover:text-secondary
                  text-lg`}
                customCss={'text-xs font-medium tracking-[1px] font-inter uppercase block'}
                href='/dashboard/private-funds/'
                label={delve(global, 'btnTextPrivateFund')}
              />
            </div>
            <div className='' onClick={() => handleLogout()} >
              <CustomLink
                extraCss={`
                  flex
                  items-center
                  justify-left
                  min-w-[171px]
                  min-h-[60px]
                  block
                  py-[8px]
                  text-primary
                  hover:text-secondary
                  text-lg`}
                customCss={'text-xs font-medium tracking-[1px] font-inter uppercase block'}
                href={null}
                label={delve(global, 'btnTextLogout')}
              />
            </div>

          </div>
        )
      }
    </div>
  )
}

export default LoginModule
