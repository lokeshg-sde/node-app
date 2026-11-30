import React from 'react'

import Section from '../Components/Section'
import ProjectsSection from './ProjectsSection'
import { WorkFlowCards, Services } from '../Components/workflow'
import { WorkCards } from '../Components/WorkExperiences'

import About from './About'
import Contact from './Contact'

export default (): JSX.Element => (
  <main>
    <Section component={<About />} name="About" sectionId="about" title="The work I care about" />
    <Section
      component={<WorkCards />}
      name="Experience"
      sectionId="work"
      title="Career journey"
    />
    <Section
      component={<ProjectsSection />}
      name="Projects"
      sectionId="portfolio"
      title="Selected work"
    />
    <Section component={<Services />} name="Skills" sectionId="tech" title="Tools I work with" />
    <Section
      component={<WorkFlowCards />}
      name="Approach"
      sectionId="work-flow"
      title="How I work"
    />
    <Section component={<Contact />} name="Contact Me" sectionId="contact" title="Get In Touch" />
  </main>
)
