import React from 'react'

import { ServicesWrapper, ServiceCard } from './styledComponents'

export const Services = (): JSX.Element => (
  <ServicesWrapper>
    <ServiceCard bannerColor="#e31f71" delay="200" icon="/assets/working-96.png" iconColor="none">
      <div>
        <img alt="" src="/assets/working-96.png" />
      </div>
      <h5>Website Development</h5>
      <p>
        I build web application backends with Node.js, Express, and Ruby on Rails, connecting REST
        APIs to MongoDB or MySQL for dependable data access.
      </p>
    </ServiceCard>
    <ServiceCard bannerColor="#00aeff" delay="400" icon="/assets/reactjs.svg" iconRadius="50">
      <div>
        <img alt="" src="/assets/reactjs.svg" />
      </div>
      <h5>Front-end Development</h5>
      <p>
        I create responsive interfaces with React, TypeScript, Material UI, and Styled Components.
        I’ve also used Highcharts and React grid libraries to build dashboards and data-reporting
        experiences.
      </p>
    </ServiceCard>
  </ServicesWrapper>
)
