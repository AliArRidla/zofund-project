import _ from 'lodash'
import React from 'react'
import { sanitizedData } from '../../../helpers/format-description'

const Achievement = ({
  title,
  achievementItems,
}) => (
  <div className="flex justify-center items-center 2xl:h-screen pb-28 border-b border-text-lightest">
    <div className="flex flex-col md:flex-row max-w-[1170px] w-full">
      <div className="flex flex-col text-center md:text-left p-4 w-full md:w-3/12">
        <h2>{title}</h2>
      </div>
      <div className="grid md:grid-cols-2 gap-[40px] text-left p-4 w-full  md:w-9/12">
        {
          _.map(achievementItems, (item) => (
            <div key={item.id} >
              <h5>{_.get(item, 'title')}</h5>
              <div
                className={'prose achivement-content mt-2'}
                dangerouslySetInnerHTML={sanitizedData(_.get(item, 'content'))}
              />
            </div>
          ))
        }
      </div>
    </div>
  </div>
)

export default Achievement
