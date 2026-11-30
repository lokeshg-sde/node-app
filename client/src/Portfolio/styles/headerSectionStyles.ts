import { css } from '@emotion/react'

export const HeaderSectionStyles = css`
  .header-section {
    min-height: unset;
    margin-bottom: 7rem;
  }
  .container {
    width: 100%;
    max-width: 1140px;
    padding-right: 24px;
    padding-left: 24px;
    margin-right: auto;
    margin-left: auto;
  }
  .hero-wrapper {
    display: flex;
    align-items: center;
    min-height: 38rem;
    padding: 3rem 2rem;
    position: relative;
    margin-top: 8rem;
    background-color: #202a35;
    background-image: linear-gradient(
        90deg,
        #202a35 0%,
        rgba(32, 42, 53, 0.97) 46%,
        rgba(32, 42, 53, 0.2) 100%
      ),
      url(/assets/programmer.png);
    background-repeat: no-repeat;
    background-position: center, right 3rem center;
    background-size: cover, 43% auto;
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 1.5rem;
    overflow: hidden;
  }
  .hero-wrapper .hero-text-wrapper {
    width: 42rem;
    max-width: 62%;
  }
  .hero-wrapper .hero-text-wrapper p:first-of-type {
    text-transform: uppercase;
    font-family: SF Pro Display, sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 0.95rem;
    line-height: 1.4rem;
    letter-spacing: 0.14em;
    color: #0fb;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
  }
  .hero-wrapper .hero-text-wrapper p:first-of-type img {
    margin: 0 7px;
  }
  .hero-wrapper .hero-text-wrapper h1 {
    font-family: SF Pro Display, sans-serif;
    font-style: normal;
    font-weight: 700;
    font-size: clamp(3.5rem, 7vw, 5.2rem);
    line-height: 1.08;
    color: #fff;
    margin-bottom: 1rem;
  }
  .hero-wrapper .hero-text-wrapper h3 {
    font-family: SF Pro Display, sans-serif;
    font-style: normal;
    font-weight: 600;
    font-size: 1.35rem;
    line-height: 1.7rem;
    color: #0fb;
    margin-bottom: 1.5rem;
    text-transform: none;
  }
  .hero-wrapper .hero-text-wrapper .role-divider {
    padding: 0 0.35rem;
    color: rgba(255, 255, 255, 0.5);
  }
  .hero-wrapper .hero-text-wrapper p:last-of-type {
    font-family: SF Pro Display, sans-serif;
    font-style: normal;
    font-weight: 400;
    font-size: 1.15rem;
    line-height: 1.8rem;
    color: rgba(255, 255, 255, 0.78);
    margin-bottom: 2rem;
  }
  .hero-wrapper .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.8rem;
  }
  .hero-wrapper .hero-text-wrapper a {
    min-height: 3.2rem;
    padding: 0 1.35rem;
    border-radius: 3rem;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: none;
    transition: background-color 160ms ease, color 160ms ease, border-color 160ms ease;
  }
  .hero-wrapper .hero-text-wrapper a.primary-action {
    background: #0fb;
    color: #14211e;
    box-shadow: 0 0.7rem 1.8rem rgba(0, 255, 187, 0.14);
  }
  .hero-wrapper .hero-text-wrapper a.secondary-action {
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.32);
  }
  .hero-wrapper .hero-text-wrapper a:hover {
    background-color: #fff;
    color: #14211e;
  }
  .hero-wrapper .hero-text-wrapper a span {
    font-family: SF Pro Display, sans-serif;
    font-style: normal;
    font-weight: 700;
    font-size: 0.95rem;
    line-height: 1.3rem;
    text-align: center;
  }
  @media (max-width: 880px) {
    .hero-wrapper {
      background-image: linear-gradient(
          90deg,
          #202a35 0%,
          rgba(32, 42, 53, 0.9) 58%,
          rgba(32, 42, 53, 0.55) 100%
        ),
        url(/assets/programmer.png);
      background-position: center, right center;
      background-size: cover, 48% auto;
    }
  }
  @media (max-width: 600px) {
    .hero-wrapper {
      min-height: 34rem;
      margin-top: 6rem;
      padding: 2rem 1.4rem;
      background-image: linear-gradient(
          90deg,
          rgba(32, 42, 53, 0.97),
          rgba(32, 42, 53, 0.86)
        ),
        url(/assets/programmer.png);
      background-position: center, right center;
      background-size: cover, 70% auto;
    }
    .hero-wrapper .hero-text-wrapper {
      width: 100%;
      max-width: 100%;
    }
    .hero-wrapper .hero-text-wrapper h3 {
      font-size: 1.1rem;
      line-height: 1.5rem;
    }
    .hero-wrapper .hero-text-wrapper p:last-of-type {
      font-size: 1rem;
      line-height: 1.6rem;
    }
  }
  @media (max-width: 380px) {
    .hero-wrapper .hero-actions {
      align-items: stretch;
      flex-direction: column;
    }
    .hero-wrapper .hero-text-wrapper a {
      width: 100%;
    }
  }
`
