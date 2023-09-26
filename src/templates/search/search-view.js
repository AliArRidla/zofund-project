import React, { useState } from 'react'
import delve from 'dlv'
import { navigate } from 'gatsby'
import { useGlobal } from '../../hooks/use-global'
import { useLocale } from '../../hooks/use-locale'
import {
  Spinner, BlockManager,
} from '../../components'
import {
  InputSearch, CardResults, NoResults,

} from './components'

const SearchView = ({
  data,
  isError,
  // status,
  isLoading,
  isLoadingPage,
  pageData,
  locale,
  total,
  queryWord,
}) => {
  const { location } = useLocale()
  const inputRef = React.useRef(null)
  const [query, setQuery] = useState(undefined)
  const blocks = delve(pageData, 'attributes.blocks')
  const { global } = useGlobal()
  const handleSearch = (value) => {
    if (value) {
      setQuery(value)
    } else {
      inputRef.current.value = ''
    }
  }

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && query) {
      navigate(`/search?query=${query}&lang=${locale || 'en'}`)
    }
  }
  if (isLoading && isLoadingPage) {
    return <Spinner loading={isLoading} />
  }

  if (isError) {
    navigate('/404/')
  }

  return (
    <div className='flex flex-col justify-center w-full max-w-[770px] mx-auto pt-5 md:pt-[70px] px-5 md:px-0 '>
      <div className='flex flex-col justify-center items-center w-full '>
        <InputSearch
          inputRef={inputRef}
          handleKeyPress={handleKeyPress}
          handleSearch={handleSearch}
          text={delve(global, 'search')}
        />
        <div className='w-full flex justify-start mt-4'>
          <span className='body-text-com font-bold'>{total}</span>
          <span className='body-text-com font-light leading-6 ml-1 mr-2'> {delve(global, 'search.textResult')}: </span>
          <span className='body-text-com font-bold'>{queryWord}</span>
        </div>
      </div>
      <div className='mt-[50px]'>
        {
          total > 0 ? (
            <div className='flex flex-col gap-[50px]'>
              {
                data.map((item, idx) => (
                  <CardResults
                    key={idx}
                    data={item}
                  />
                ))
              }
            </div>
          ) : (
            <NoResults
              text={delve(global, 'search.noResults')}
            />
          )
        }
      </div>
      <div className='-mx-5 md:-mx-[300px]'>
        <BlockManager blocks={blocks} location={location} />
      </div>
    </div>
  )
}

export default SearchView
