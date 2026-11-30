import styled from '@emotion/styled'

export const ProjectsSection = styled('section')`
  width: 98vw;
  padding-right: 15px;
  padding-left: 15px;
  margin-right: auto;
  margin-left: auto;
  @media (max-width: 600px) {
    margin-bottom: 10rem;
  }
  .portfolio-header {
    color: white;
    margin-bottom: 5.1rem;
  }
`

export const ProjectsContainer = styled.div`
  max-width: 1140px;
  margin-left: auto;
  margin-right: auto;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1.25rem;
`

export const ProjectContainer = styled.div`
  display: flex;
  flex: 1 1 19rem;
  flex-direction: column;
  max-width: 22rem;
  min-height: 25rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 1rem;
  background: #292d31;
  box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.18);
  font-family: SF Pro Display, sans-serif;
  transition: transform 180ms ease, border-color 180ms ease;
  &:hover {
    transform: translateY(-4px);
    border-color: rgba(0, 255, 187, 0.45);
  }
  .project-art {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 8rem;
    background: linear-gradient(135deg, rgba(0, 255, 187, 0.12), rgba(48, 80, 107, 0.38));
  }
  .project-art img {
    width: 6rem;
    height: 6rem;
    object-fit: contain;
  }
`

export const ProjectCardInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 1.25rem;
  color: #fff;
  h4 {
    line-height: 1.35;
    color: #fff;
    font-size: 1.2rem;
    font-weight: 700;
    margin-bottom: 0.55rem;
  }
  p {
    line-height: 1.65;
    color: rgba(255, 255, 255, 0.72);
    margin: 0 0 1.1rem;
    font-size: 0.95rem;
    flex: 1;
  }
  a {
    display: inline-block;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 700;
    color: #0fb;
    padding: 0.45rem 0;
  }
  a:hover {
    color: #fff;
  }
`
