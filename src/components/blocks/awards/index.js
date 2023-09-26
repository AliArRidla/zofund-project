import _ from 'lodash'
import React from 'react'
import {
  Tab, Tabs, TabList, TabPanel,
} from 'react-tabs'
import 'react-tabs/style/react-tabs.css'
import { useGlobal } from '../../../hooks/use-global'
import Table from '../../shared/table'

const Awards = (props) => {
  const { global } = useGlobal()
  const { awards } = props
  return (
    <div className="text-text-primary body-font flex justify-center items-center 2xl:h-screen mb-8">
      <div className="flex container w-full  content-center pt-5">
        <div className="lg:flex-grow  md:mx-auto flex flex-col text-left p-4 md:p-0">
          <Tabs className={'flex flex-col justify-items-around'}>
            <TabList className={'flex flex-row flex-wrap justify-between'}>
              {
                global && _.map(global?.yearsAwards, (tab) => (
                  <Tab
                    className='font-inter text-xs leading-[27px] tracking-[1px] font-medium cursor-pointer text-center hover:border-secondary hover:text-secondary hover:border-b-[3px] pb-2 px-2 min-w-[70px]'
                    selectedClassName={'border-secondary border-b-[3px] text-secondary'}
                    key={tab.id}>
                    {tab.year}
                  </Tab>
                ))
              }
            </TabList>

            {
              global && _.map(global?.yearsAwards, (tab) => (
                <TabPanel key={tab.id}>
                  <Table awards={awards} year={tab.year} />
                </TabPanel>
              ))
            }

          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default Awards
