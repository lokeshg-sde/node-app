import React from 'react'

import NavBar from './NavBar'

export default function HeaderSection(): JSX.Element {
  return (
    <header className="header-section" id="home">
      <NavBar />
      <div className="container">
        <div className="hero-wrapper">
          <div className="hero-text-wrapper">
            <p className="hi">
              <span>Hi, I’m</span>
              <img
                alt=""
                aria-hidden="true"
                src="/assets/waving.png"
                style={{ width: '1.5rem', height: '1.5rem' }}
              />
            </p>
            <h1>Lokesh G</h1>
            <h3>
              Software Engineer <span className="role-divider">·</span> Full-stack Developer
            </h3>
            <p className="info">
              I build thoughtful web products from interface to API—turning complex workflows into
              reliable, useful experiences with React, Node.js, and Ruby on Rails.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#portfolio">
                <span>Explore my work</span>
              </a>
              <a className="secondary-action" href="#contact">
                <span>Let’s connect</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
