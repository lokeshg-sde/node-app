import React from 'react'

import { ProjectCardInfo, ProjectContainer } from './CardItem'

type Props = {
  title: string
  description: string
  link: string
}

const ProjectInfo = ({ title, description, link }: Props) => (
  <ProjectCardInfo className="profile-card">
    <h4>{title}</h4>
    <p>{description}</p>
    <a href={link} rel="noreferrer" target={link.startsWith('#') ? undefined : '_blank'}>
      {link.startsWith('#') ? 'Ask me about this project' : 'View project'}
    </a>
  </ProjectCardInfo>
)

export default ({ title, description, link, image }: Props & { image: string }): JSX.Element => (
  <ProjectContainer as="article" className="project-container">
    <div aria-hidden="true" className="project-art">
      <img alt="" src={image} />
    </div>
    <ProjectInfo description={description} link={link} title={title} />
  </ProjectContainer>
)
