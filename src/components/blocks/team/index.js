import _ from 'lodash'
import React, { useState, useEffect } from 'react'
import {
  Tab, Tabs, TabList, TabPanel,
} from 'react-tabs'
import 'react-tabs/style/react-tabs.css'
import { useGlobal } from '../../../hooks/use-global'
import CardTeam from '../../shared/card-team'
import PopupTeam from './pop-up'
import { useLocale } from '../../../hooks/use-locale'

const Teams = (props) => {
  const isBrowser = typeof window !== 'undefined'
  const { global } = useGlobal()
  const { teams } = props
  const [teamSelectedIndex, setTeamSelectedIndex] = useState(null)
  const activeSlug = _.get(global, 'filterTeams[0].slug')
  const [activeList, setActiveList] = useState(activeSlug)
  const [indexs, setIndexs] = useState([])

  const openTeamCard = (id, idx) => {
    setTeamSelectedIndex(idx)
    if (isBrowser) {
      document.documentElement.className = 'hidden-html'
    }
  }
  // how to add class to the html

  const closeTeamCard = () => {
    setTeamSelectedIndex(null)
    if (isBrowser) {
      document.documentElement.className = ''
    }
  }

  const handleTabs = (e) => {
    const acList = _.get(global, `filterTeams[${e}].slug`)
    setActiveList(acList)
  }

  useEffect(() => {
    const idxs = _.map(
      _.filter(teams, { attributes: { type: activeList } }), (item, idx) => ({
        id: item.id,
        index: idx,
      }),
    )
    setIndexs(idxs)
  }, [activeList])
  const locale = useLocale()
  return (
    <>
      <div className="md:mx-auto mb-8">
        <div className="md:max-w-[875px] mx-auto w-full pt-5">
          <div className="lg:flex-grow  mx-auto flex flex-col text-left p-4 text-text-primary">
            <Tabs onSelect={handleTabs}>
              <TabList className={'flex flex-row flex-wrap justify-start md:justify-center mb-[70px]'}>
                {
                  !!global && _.map(global?.filterTeams, (tab) => (
                    <Tab
                      className='
                        w-1/2
                        md:w-auto
                        font-inter
                        font-medium
                        cursor-pointer
                        text-center
                        hover:border-secondary
                        hover:border-b-[3px]
                        pb-1
                        md:pb-2
                        px-4
                        md:mx-10
                        uppercase
                        text-inherit hover:text-secondary'
                      selectedClassName={'border-secondary border-b-[3px] text-secondary'}
                      key={tab.id}>
                      <span className={`${locale.locale === 'zh-CN' ? 'text-xs !text-[14px]' : 'text-xs'} tracking-[1px]`}>{tab.label}</span>
                    </Tab>
                  ))
                }
              </TabList>

              {
                !!global && _.map(global?.filterTeams, (tab) => (
                  <TabPanel key={tab.id}>
                    <div className='grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-[50px]'>
                      {
                        _.map(
                          _.filter(teams, { attributes: { type: tab.slug } }), (item, idx) => (
                            <CardTeam
                              idx={idx}
                              key={item?.id}
                              id={item?.id}
                              {...item.attributes}
                              openTeamCard={openTeamCard}
                            />
                          ),
                        )
                      }
                    </div>
                  </TabPanel>
                ))
              }

            </Tabs>
          </div>
        </div>
        {
          _.isNumber(teamSelectedIndex) && (
            <PopupTeam
              setTeamSelectedIndex={setTeamSelectedIndex}
              teamSelectedIndex={teamSelectedIndex}
              teams={teams}
              indexs={indexs}
              onClosed={() => closeTeamCard()}
            />
          )
        }
      </div>
    </>

  )
}

export default Teams
