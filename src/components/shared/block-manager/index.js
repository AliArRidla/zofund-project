/* eslint-disable no-underscore-dangle */
/* eslint-disable default-case */
import React from 'react'
import {
  Accordion,
  Achievement,
  Awards,
  Banner,
  ContentText,
  Cta,
  DisplayImages,
  Header,
  Insights,
  LinksBlock,
  Milestone,
  SectionText,
  Team,
  Hero,
} from '../../blocks'

const lookup = {
  'block.section-text': SectionText,
  'block.hero': Hero,
  'block.header': Header,
  'block.cta': Cta,
  'block.careers': Accordion,
  'block.accordion': Accordion,
  'block.insights': Insights,
  'block.content-text': ContentText,
  'block.team': Team,
  'block.awards': Awards,
  'block.milestone': Milestone,
  'block.achievement': Achievement,
  'block.banner': Banner,
  'block.double-image': DisplayImages,
  'block.links-block': LinksBlock,
}

const Block = ({ block, ...rest }) => {
  const { __component } = block
  const Component = lookup[__component]
  const props = { ...block, ...rest }

  return <Component {...props} />
}

const BlockManager = ({ blocks, ...rest }) => (
  <div className='flex flex-col w-full'>
    {blocks.map((block) => <Block key={Math.random()} block={block} {...rest} />)}
  </div>

)

BlockManager.defaultProps = {
  blocks: [],
}

export default BlockManager
