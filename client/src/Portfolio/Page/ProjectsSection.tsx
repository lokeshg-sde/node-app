import React from 'react'

import { ProjectsContainer } from '../Components/Projects/CardItem'
import ProjectCard from '../Components/Projects/ProjectCard'

type ProjectInfo = {
  title: string
  description: string
  link: string
  image: string
}
const projects: ProjectInfo[] = [
  {
    title: 'CRUD Application API',
    description:
      'A Ruby on Rails API for tracking employee workflows, with MySQL persistence for creating and managing records.',
    image: '/assets/deployment.png',
    link: `https://github.com/lokeshg-fsd/crud`,
  },
  {
    description:
      'A React single-page portfolio backed by Express, built to present my work, experience, and technical skills.',
    image: '/assets/website.svg',
    link: 'https://expressjs-with-reactjs.herokuapp.com/',
    title: 'Portfolio Page',
  },
  {
    description:
      'A MERN application for tracking web-application traffic and exploring usage insights through dashboards.',
    image: '/assets/discover.png',
    link: 'https://expressjs-with-reactjs.herokuapp.com/users/login',
    title: 'MERN Stack App',
  },
  {
    description:
      'A small React application exploring how a custom Webpack configuration bundles and serves a frontend.',
    image: '/assets/programmer.png',
    link: 'https://github.com/lokeshg-fsd/react-with-webpack',
    title: 'Webpack Player',
  },
  {
    description:
      `A workplace planning concept for organizing teams, understanding space utilization,
      and supporting better operational decisions.`,
    image: '/assets/note.png',
    link: '#contact',
    title: 'Workplace Tracker',
  },
  {
    description:
      'A blood-bank portal concept connecting hospitals, distributors, and donors to help coordinate blood requests.',
    image: '/assets/circular.png',
    link: 'https://github.com/RubyOnRailsDemo/development',
    title: 'Blood Bank Portal',
  },
]

const ProjectsSection = (): JSX.Element => (
  <ProjectsContainer>
    {projects.map(({ title, description, link, image }: ProjectInfo, index: number) => (
      <ProjectCard description={description} image={image} key={index} link={link} title={title} />
    ))}
  </ProjectsContainer>
)

export default ProjectsSection
