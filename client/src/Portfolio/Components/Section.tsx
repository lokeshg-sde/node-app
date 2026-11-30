import React from 'react'
import styled from '@emotion/styled'

import SectionHeader from './SectionHeader'

const Section = styled('section')`
  width: calc(100% - 32px);
  max-width: 1170px;
  margin-right: auto;
  margin-left: auto;
  margin-bottom: 7rem;
  scroll-margin-top: 6rem;
  @media (max-width: 600px) {
    margin-bottom: 5rem;
  }
  .portfolio-header {
    color: white;
    margin-bottom: 3rem;
  }
`

type SectionProps = {
  sectionId: string
  title: string
  name: string
  component?: JSX.Element
}

export default ({ sectionId, title, name, component }: SectionProps): JSX.Element => (
  <Section id={sectionId}>
    <SectionHeader name={name} title={title} />
    {component}
  </Section>
)
