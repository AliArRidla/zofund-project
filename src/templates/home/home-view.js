import _ from 'lodash'
import React, { Suspense } from 'react'
import {
  // NoResults,
  Seo,
  Spinner,
  Hero,
  Numbers,
  SearchBlock,
} from '../../components'
import {
  Banner,
  Cta,
  SectionText,
} from '../../components/blocks'
import CompanyNews from './components/company-news'
import Insighs from './components/insighs'

const HomeView = ({
  data,
  isLoading,
  companyNews,
  isLoadingCompanyNews,
}) => (
  <Suspense fallback={<Spinner loading={isLoading && isLoadingCompanyNews} />}>
    <div className="flex flex-col justify-center">
      <Hero {...data?.attributes.hero} />
      <Numbers {...data?.attributes.numbersHome} />
      <SearchBlock />
      <SectionText {...data?.attributes.blockSectionText} />
      {
        data && _.map(_.get(data, 'attributes.SectionText'), (text, idx) => (
          <SectionText {...text} key={idx} isHome={true}/>
        ))
      }
      <Banner {...data?.attributes.Banner} />
      <CompanyNews data={data} companyNews={companyNews} />
      <Insighs data={data} />
      <Cta {...data?.attributes.cta} />
    </div>
    <Seo
      title={_.get(data, 'attributes.seo.metaTitle')}
      description={_.get(data, 'attributes.seo.metaDescription')}
    />
  </Suspense>

)

export default HomeView
