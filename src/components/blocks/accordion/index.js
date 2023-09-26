import React from 'react'
import Accordion from '../../shared/accordion'

const Careers = ({ careers }) => (
  <div className='flex justify-center'>
    <div className='container flex flex-col px-5 md:px-0'>
      <Accordion data={careers} />
    </div>
  </div>
)

export default Careers
