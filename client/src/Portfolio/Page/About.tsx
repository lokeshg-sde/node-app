import React from 'react'

import AboutContainer from '../Components/AboutContainer'

export default (): JSX.Element => (
  <AboutContainer>
    <p>
      I’m <code>Lokesh G</code>, a software engineer who enjoys building web products that make
      everyday work simpler. I work across the stack—from shaping a clear, accessible interface to
      designing the APIs and data flows behind it.
    </p>
    <p>
      My experience includes React and TypeScript interfaces, Node.js and Express APIs, and Ruby on
      Rails applications backed by MongoDB or MySQL. I’ve also worked with Material UI, Styled
      Components, and Highcharts to build useful, data-rich product experiences.
    </p>
    <p>
      I’m motivated by thoughtful product engineering: understanding the people and problems behind
      a feature, delivering dependable solutions with a team, and continuing to grow toward greater
      ownership of architecture and product outcomes.
    </p>
    <a download="Lokesh-G.pdf" href="/assets/LOKESH-G.pdf">
      Download resume
    </a>
  </AboutContainer>
)
