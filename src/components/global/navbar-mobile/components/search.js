import React from 'react'
import delve from 'dlv'
import { useGlobal } from '../../../../hooks/use-global'

const SearchBlock = ({
  handleSearch, handleKeyPress,
}) => {
  const { global } = useGlobal()
  return (
    <div className='
      flex flex-row
      justify-center
      items-center
      my-5
      border-text-lightest
      '>
      <div className='container md:px-[100px] flex flex-col gap-[15px] md:flex-row md:gap-[66px]'>
        <div className='w-full md:w-5/12'>
          <div className='container bg-muted-light border-b-secondary border-b flex justify-center items-center'>
            <span className="material-symbols-outlined min-h-[47px] !flex items-center bg-white text-secondary pl-3">search</span>
            <input
              type="text"
              onChange={(e) => handleSearch(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={delve(global, 'search.placeHolder')}
              className="min-h-[47px] w-full pl-3 pr-4 text-[15px] text-muted-text border-transparent"/>
          </div>

        </div>
      </div>
    </div>
  )
}

export default SearchBlock
