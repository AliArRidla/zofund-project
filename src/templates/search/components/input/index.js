import React from 'react'
import delve from 'dlv'

const InputSearch = ({
  handleSearch,
  handleKeyPress,
  inputRef,
  text,
}) => (
  <div className='flex justify-center items-center w-full relative bg-muted-light'>
    <span onClick={() => handleSearch(undefined)} className="material-symbols-outlined absolute right-[10px] top-1/2  -translate-y-2/4 cursor-pointer">close</span>
    <span className="material-symbols-outlined search-icon-page">search</span>
    <input
      ref={inputRef}
      onChange={(e) => handleSearch(e.target.value)}
      onKeyDown={handleKeyPress}
      className={`
      rounded-sm
          bg-muted-light
          w-full 
          pl-10
          pr-10
          max-w-[970px] 
          min-h-[43px]
          block
          border-secondary
          border-b
          py-[6px]
          focus:outline-none
          text-text-primary
          text-[15px]
          font-light leading-6
        `}
      type='text'
      placeholder={delve(text, 'placeHolder')}
    />
  </div>
)

export default InputSearch
