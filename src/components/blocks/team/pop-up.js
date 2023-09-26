import React, { useEffect, useState } from 'react'
import _ from 'lodash'
import delve from 'dlv'
import { sanitizedData } from '../../../helpers/format-description'
import { getStrapiMedia } from '../../../utils'

const PopupTeam = ({
  onClosed,
  setTeamSelectedIndex,
  teamSelectedIndex,
  teams,
  indexs,

}) => {
  const [teamSelected, setTeamSelected] = useState(null)
  const onGoToTeam = (index) => {
    const objIndx = indexs[index + teamSelectedIndex]
    if (objIndx?.id) {
      const ix = _.findIndex(teams, { id: objIndx.id })
      setTeamSelected(teams[ix])
      setTeamSelectedIndex(objIndx.index)
    }
    return null
  }

  useEffect(() => {
    const objIndx = indexs[teamSelectedIndex]
    const ix = _.findIndex(teams, { id: objIndx.id })
    setTeamSelected(teams[ix])
  }, [])

  return (
    <div className='
    w-full
    h-full
    fixed
    inset-0
    bg-black/[.6] z-50
    '>

      <div className="
        bg-white
        absolute
        top-[50%]
        left-[50%]
        transform
        -translate-x-1/2
        -translate-y-1/2
        px-5
        pt-5
        pb-[50px]
        md:py-[120px]
        md:px-[70px]
        w-full
        h-full
        md:h-auto
        md:w-[970px]
        overflow-auto
        h-[100vh]
        md:max-h-[80%]">
        <div className='block h-fit pt-[120px] md:pt-0'>
          <div>
            <div className='flex flex-row absolute top-4 left-4 gap-4'>
              <div
                onClick={() => onGoToTeam(-1)}
                className='w-[30px] h-[30px] border border-secondary rounded-full flex justify-center items-center cursor-pointer'>
                <span className="material-symbols-outlined text-secondary  ml-1 scale-75">arrow_back_ios</span>
              </div>
              <div
                onClick={() => onGoToTeam(1)}
                className='w-[30px] h-[30px] border border-secondary rounded-full flex justify-center items-center cursor-pointer'>
                <span className="material-symbols-outlined text-secondary ml-1 scale-75">arrow_forward_ios</span>
              </div>
            </div>
            <button
              className='
                pointer
                absolute
                right-0
                top-0
                mt-4
                mr-4
                text-3xl
                leading-none
                font-semibold
                outline-none
                focus:outline-none'
              onClick={() => onClosed()}
            >
              <span className="material-symbols-outlined">
                close
              </span>
            </button>
          </div>
          <div className="flex  flex-col md:flex-row content justify-center items-center md:items-start">
            <div className='w-1/2 md:w-3/12'>
              <div className='aspect-w-3 aspect-h-4 overflow-hidden'>
                <img
                  className='w-full h-full object-center object-cover lg:w-full lg:h-full'
                  alt=''
                  src={getStrapiMedia(delve(teamSelected, 'attributes.imageProfile.data.attributes.url'))}
                />
              </div>
            </div>
            <div className='md:w-9/12 py-4 md:py-0 md:px-3 md:pl-[30px] text-str md:text-left'>
              <h3 className='text-[25px] text-center md:text-left leading-8'>{delve(teamSelected, 'attributes.name')}</h3>
              <p className='body-text-com text-center md:text-left  mb-8'>{delve(teamSelected, 'attributes.position')}</p>
              <div
                className={'prose team-member body-2'}
                dangerouslySetInnerHTML={sanitizedData(delve(teamSelected, 'attributes.description'))} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default React.memo(PopupTeam)
