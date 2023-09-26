/* eslint-disable react/display-name */
import React from 'react'
import delve from 'dlv'
import { getStrapiMedia } from '../../../utils'
import 'reactjs-popup/dist/index.css'
import './team-style.css'

const CardTeam = ({
  name,
  imageProfile,
  position,
  id,
  openTeamCard,
  idx,
}) => (
  <>
    <div className='mb-10 cursor-pointer' onClick={() => openTeamCard(id, idx)}>
      <div className='aspect-w-3 aspect-h-4 overflow-hidden mb-7'>
        <img
          alt={getStrapiMedia(delve(imageProfile, 'data.attributes.alternativeText'))}
          className='w-full h-full object-center object-cover lg:w-full lg:h-full'
          src={getStrapiMedia(delve(imageProfile, 'data.attributes.url'))} />
      </div>
      <h5 >{name}</h5>
      <p className='body-text-com'>{position}</p>
    </div>

  </>

)

export default CardTeam
