import _ from 'lodash'
import React, { useEffect, useState } from 'react'
import {
  Tab, Tabs, TabList, TabPanel,
} from 'react-tabs'
import 'react-tabs/style/react-tabs.css'
import { getStrapiMedia } from '../../../utils'
import { sanitizedData } from '../../../helpers/format-description'

const Milestone = ({
  title,
  yearTextMilestone,
}) => {
  const [years, setYears] = useState([])

  useEffect(() => {
    const y = _.reduce(yearTextMilestone, (result, value) => {
      result.push(_.toNumber(value.year))
      return result
    }, [])
    setYears(_.sortBy(y).reverse())
  }, [yearTextMilestone])

  return (
    <div className="text-gray-600 body-font flex justify-center items-center 2xl:h-screen mb-28 mt-[70px] md:my-28">
      <div className="container w-full  content-center pt-5">
        <div className='flex flex-row text-center justify-center items-center mb-[50px] md:mb-[70px]'>
          <h2>{title}</h2>
        </div>
        <div className=" flex flex-col text-left p-4 text-text-primary">
          <Tabs>
            <TabList className={'flex flex-row flex-wrap justify-start md:justify-around'}>
              {
                years && _.map(_.compact(years), (tab, idx) => (
                  <Tab
                    className='font-inter text-[12px] font-medium leading-[24px] text-inherit tracking-[1px] cursor-pointer text-center hover:text-secondary hover:border-secondary hover:border-b-[3px] pb-2 px-4'
                    selectedClassName={'border-secondary border-b-[3px] text-secondary'}
                    key={idx}>
                    {_.toString(tab)}
                  </Tab>
                ))
              }
            </TabList>

            {
              years && _.map(years, (tab, idx) => (
                <TabPanel
                  className='w-full'
                  key={idx}>
                  <div className={'width-full flex flex-row pt-[70px]'}>
                    <div className='hidden md:w-6/12 md:flex justify-end pr-10'>
                      <div className='h-[420px] w-[330px] overflow-hidden'>
                        <img src={getStrapiMedia(_.get(_.head(_.filter(yearTextMilestone, { year: _.toString(tab) })), 'picture.data.attributes.formats.medium.url'))} alt="" />
                      </div>
                    </div>
                    <div className='w-full md:w-6/12 flex flex-col justify-center'>
                      <h5 className='pb-[37px] leading-[24px]'>{_.get(_.head(_.filter(yearTextMilestone, { year: _.toString(tab) })), 'year')}</h5>
                      <div className='max-w-[370px]'>
                        <div
                          className={'prose milestone-content body-2'}
                          dangerouslySetInnerHTML={sanitizedData(_.get(_.head(_.filter(yearTextMilestone, { year: _.toString(tab) })), 'content'))} />
                      </div>
                    </div>
                  </div>
                </TabPanel>
              ))
            }

          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default Milestone
