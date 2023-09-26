import React, { useState } from 'react'
import delve from 'dlv'
import { navigate } from 'gatsby'
import { useQuery } from 'react-query'
import { useGlobal } from '../../../hooks/use-global'
import { getTags } from '../../../utils'
import { useLocale } from '../../../hooks/use-locale'
import Tag from '../../shared/tag'

const SearchBlock = () => {
  const { global } = useGlobal()
  const { locale } = useLocale()
  const [query, setQuery] = useState(undefined)

  const handleSearch = (value) => {
    setQuery(value)
  }
  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && query) {
      navigate(`/search?query=${query}&lang=${locale || 'en'}`)
    }
  }

  const {
    data,
    // isLoading, isError, status,
  } = useQuery(
    [
      'tags',
      { locale },
    ],
    getTags,
  )
  const tags = data?.tags
  // console.log(locale)
  return (
    <div className='
      flex flex-row
      justify-center
      items-center
      pt-[100px]
      md:pt-0
      md:h-[220px]
      mb-8
      border-text-lightest
      border-t
      '>
      <div className='container px-[20px] md:px-[100px] flex flex-col gap-[30px] md:flex-row md:gap-[66px]'>
        <div className='w-full md:w-5/12'>
          <p className={`${locale !== 'en' ? 'tag text-[12px]' : 'tag'} font-medium tracking-[1.5px] text-muted-tag mb-2`}>{delve(global, 'search.searchLabelHome')}</p>
          <div className='border-b border-b-[#a38a68] min-h-[47px] relative'>
            <span className="material-symbols-outlined search-icon-home">search</span>
            <input
              type="text"
              onChange={(e) => handleSearch(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder={delve(global, 'search.placeHolder')}
              className="bg-muted-light min-h-[47px] w-full px-4 text-[15px] text-muted-text border-transparent pl-[30px]"/>
          </div>

        </div>
        <div className='w-full md:w-7/12'>
          <p className={`${locale !== 'en' ? 'tag text-[12px]' : 'tag'} font-medium tracking-[1.5px] text-muted-tag mb-2`}>{delve(global, 'search.hotKeywordsLabel')}</p>
          <div className='flex flex-row flex-wrap gap-4 hover:border-rose'>
            {
              tags?.map((tag) => (
                <div
                  className='w-[fit-content]'
                  onClick={() => navigate(`/search?query=${delve(tag, 'attributes.tagName')}&lang=${locale || 'en'}`)}
                  key={tag.id}>
                  <Tag
                    text={delve(tag, 'attributes.tagName')}
                    color='secondary'
                    hoverColor='rose'
                  />
                </div>

              ))
            }

          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchBlock
