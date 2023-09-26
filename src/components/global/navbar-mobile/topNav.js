import React from 'react'
import delve from 'dlv'
import _ from 'lodash'
import CustomLink from '../../shared/custom-link'
import Img from '../../shared/img'
import SearchBlock from './components/search'
import ButtonWidthICons from '../../shared/button-width-icon'
import Accordion from './components/accordion-menu'
import { useGlobal } from '../../../hooks/use-global'
import LoginModule from './components/login-module'

const TopNav = ({
  navigation,
  localeList,
  locale,
  goTo,
  onToggleNavbar,
  onToggleSearch,
  toggleSearch,
  changeLocale,
  handleKeyPress,
  menu,
  closeMenu,
  toggleNavbar,
  handleSearch,
}) => {
  const { global } = useGlobal()
  const topMenu = _.get(navigation, 'topMenu')
  const reversedItems = _.reverse(_.cloneDeep(topMenu))
  return (

    <div
      className={'flex flex-col w-full'}
    >
      {/* nav */}
      <div className='flex flex-row justify-between w-full min-h-[38px] mb-[20px] px-5 pt-5 '>

        <ButtonWidthICons
          onClickHandler={() => onToggleSearch()}
          iconName={toggleSearch ? 'close' : 'search'}
        />

        <div
          onClick={ () => goTo(`/?lang=${locale || 'en'}`)}
          className="flex flex-row items-center"
        >
          <div className="w-[200px] flex flex-row items-center">
            <Img
              className={'m-0'}
              alt={delve(navigation, 'logo.data.attributes.alt')}
              src={delve(navigation, 'logo.data.attributes.url')}
            />
          </div>
        </div>

        <ButtonWidthICons
          onClickHandler={() => onToggleNavbar()}
          iconName={toggleNavbar ? 'close' : 'menu'}
        />

      </div>

      {/* mobile menu */}
      {toggleNavbar && !toggleSearch ? (
        <div className='flex flex-col h-screen overflow-y-scroll h-max-screen'>
          <ul className="items-center justify-center space-y-8 md:flex md:space-x-6 md:space-y-0 pt-[30px]">
            <Accordion data={menu} setOnToggleNavbar={closeMenu} />
          </ul>
          <LoginModule
            onToggleNavbar={onToggleNavbar}
            closeMenu={closeMenu}
            global={global}
          />
          <div className="h-[200px] inset-x-0 bottom-0 flex flex-col gap-y-[30px] items-center border-t border-muted-medium pt-5 mb-[200px] mt-4 bg-white">
            {navigation && _.map(reversedItems, (item, index) => (
              item.href !== '/search' ? <CustomLink
                key={index}
                onClick={() => closeMenu()}
                customCss={'text-local my-4'}
                {...item}
              /> : <></>
            ))}
            <div className="flex flex-row items-center justify-evenly ">
              {/* {console.log(localeList)} */}
              {localeList?.map((loc) => (
                <h5
                  onClick={() => changeLocale(loc)}
                  key={loc.id}
                  className="text-local mx-3"
                >
                  <span className={loc.code !== locale ? 'text-[10px] tracking-[1.5px] font-medium leading-5 text-text-primary' : 'text-[10px] tracking-[1.5px] font-medium leading-5 text-text-lightest '}>
                    <span>{loc?.name}</span>
                  </span>

                </h5>
              ))}
            </div>
          </div>
        </div>
      ) : null}
      {/* search block */}
      {toggleSearch && !toggleNavbar ? (
        <div
          className={'rows-2 justify-between w-full px-5 border-t bg-muted-light relative'}
        >
          <SearchBlock
            handleSearch={handleSearch}
            handleKeyPress={handleKeyPress}
          />

        </div>
      ) : null}
    </div>

  )
}

export default React.memo(TopNav)
