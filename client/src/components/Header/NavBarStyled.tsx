import styled from '@emotion/styled'

export default styled.nav`
  position: fixed;
  top: 0;
  z-index: 10;
  width: 100%;
  background-color: rgba(28, 31, 35, 0.94);
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  backdrop-filter: blur(12px);
  .navbar {
    padding: 0.5rem 1rem;
  }
  .px-4 {
    max-width: 1140px;
    display: flex;
    width: 100%;
    margin-right: auto;
    margin-left: auto;
  }
  .navbar,
  .navbar .nav-container {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }
  .navbar-brand {
    display: inline-block;
    padding-top: 0.3125rem;
    padding-bottom: 0.3125rem;
    margin-right: 1rem;
    font-size: 1.25rem;
    line-height: inherit;
    white-space: nowrap;
  }
  .navbar-brand:focus,
  .navbar-brand:hover {
    text-decoration: none;
  }
  .navbar-nav {
    display: flex;
    flex-direction: row;
    padding-left: 0;
    margin-bottom: 0;
    list-style: none;
  }
  .navbar-nav .nav-link {
    text-decoration: none;
    padding-right: 0;
    padding-left: 0;
  }
  .navbar-nav .dropdown-menu {
    position: static;
    float: none;
  }
  .navbar-text {
    display: inline-block;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
  }
  .navbar-collapse {
    flex-basis: 100%;
    flex-grow: 1;
    align-items: center;
  }
  .navbar-toggler {
    padding: 0.25rem 0.75rem;
    font-size: 1.25rem;
    line-height: 1;
    background-color: transparent;
    border: 1px solid transparent;
    border-radius: 0.25rem;
  }
  .navbar-toggler:focus,
  .navbar-toggler:hover {
    text-decoration: none;
  }
  .navbar-toggler-icon {
    display: inline-block;
    width: 1.5em;
    height: 1.5em;
    vertical-align: middle;
    content: '';
    background: no-repeat 50%;
    background-size: 100% 100%;
  }
  .navbar-expand {
    flex-flow: row nowrap;
    justify-content: flex-start;
  }
  .navbar-expand > .container {
    padding-right: 0;
    padding-left: 0;
  }
  .navbar-expand .navbar-nav {
    flex-direction: row;
  }
  .navbar-expand .navbar-nav .dropdown-menu {
    position: absolute;
  }
  .navbar-expand .navbar-nav .nav-link {
    padding-right: 0.5rem;
    padding-left: 0.5rem;
  }
  .navbar-expand > .container {
    flex-wrap: nowrap;
  }
  .navbar-expand .navbar-collapse {
    display: flex !important;
    flex-basis: auto;
  }
  .navbar-expand .navbar-toggler {
    display: none;
  }
  #navbarSupportedContent {
    display: flex;
    flex-direction: row;
    width: auto;
    margin-left: auto;
  }

  ul {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: flex-end;
    margin-left: auto;
    margin-right: 0;
    padding: 0;
    gap: 0.4rem;
    list-style: none;
  }
  & a {
    text-decoration: none;
    color: rgba(255, 255, 255, 0.82);
    font-weight: 700;
  }
  & li {
    width: auto;
    height: auto;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  & li a {
    padding: 0.6rem 0.75rem;
    border-radius: 2rem;
    transition: background-color 150ms ease, color 150ms ease;
  }
  & li a:hover {
    color: #0fb;
    background-color: rgba(0, 255, 187, 0.08);
  }
  .mobile-menu {
    display: none;
  }
  @media (max-width: 880px) {
    #navbarSupportedContent {
      display: none;
    }
    .mobile-menu {
      display: block;
    }
    & .nav-container {
      padding-right: 1rem !important;
      padding-left: 1rem !important;
    }
    & ul li {
      display: none;
    }
  }
`
