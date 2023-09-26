import React from 'react'
import delve from 'dlv'

const ToogleSearch = ({
  handleSearch,
  handleKeyPress,
  query,
  setQuery,
  onToggleNavbar,
  global,
}) => (
  <div
    className='flex flex-row justify-center w-full absolute z-20'>
    <div className='flex flex-row justify-center w-full absolute z-20 p'>
      <div className='!max-w-[1130px] container bg-muted-light mx-auto h-[150px] flex justify-center items-center relative'>
        <span onClick={onToggleNavbar} className="material-symbols-outlined absolute right-4 top-4 cursor-pointer">close</span>
        <span className="material-symbols-outlined absolute left-[80px]">search</span>
        <input
          onChange={(e) => handleSearch(e.target.value)}
          onKeyDown={handleKeyPress}
          className={`
                  w-full 
                  pl-10
                  max-w-[970px] 
                  min-h-[43px]
                  block
                  border-secondary                  
                  py-[6px]
                  focus:outline-none                  
                  text-[15px]
                  border-b
                  rounded-sm  
                  text-text-primary                
                `}
          value={!query ? '' : query}
          type='text'
          placeholder={delve(global, 'search.placeHolder')}
        />
        <span onClick={() => setQuery(false)} className={`material-symbols-outlined close-search-icon cursor-pointer ${query ? 'visible' : 'invisible'}`}>close</span>
      </div>
    </div>
    <div
      style={
        {
          width: '100%',
          height: 'calc(100vh - 143px)',
        }
      }
      className='z-10 bg-primary opacity-25'>
    </div>
  </div>
)

export default ToogleSearch
