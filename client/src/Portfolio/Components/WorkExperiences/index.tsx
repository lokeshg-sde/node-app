import styled from '@emotion/styled'

import { FlipFlop } from './WorkCard'

const Container = styled.div`
  display: flex;
  justify-content: space-between;
  margin: auto;
  max-width: 1140px;
  flex-wrap: wrap;
`

const workCardsData: {
  title: string
  logo: string
  duration: string
  image?: string
  info: string
  backSideText?: string
  textColorFront?: string
  backgroundColorFront?: string
  textColorBack?: string
  backgroundColorBack?: string
}[] = [
  {
    title: 'Executive Software Engineer',
    logo: 'assets/ss-logo.svg',
    duration: 'Apr 2021 - Present',
    image: '/assets/ss.png',
    info: `Contribute to product development as part of a software engineering team,
    working across application features and ongoing improvements.`,
    backSideText: `Collaborate with teammates, keep code understandable, and share technical and product ideas
    that improve the experience and reliability of the application.`,
    textColorBack: '#00FFBB',
  },
  {
    title: 'Software Engineering Trainee',
    logo: 'assets/ss-logo.svg',
    duration: 'Sept 2020 - Mar 2021',
    image: '/assets/ss.png',
    info: `Started my software engineering career as a trainee, learning web development
    while contributing to project work.`,
    backSideText: `Built experience with React, Material UI, Highcharts, and Ruby on Rails, including
    React interfaces for Rails applications and support for an existing product.`,
    textColorBack: '#00FFBB',
  },
  {
    title: 'Student',
    logo: 'S',
    duration: 'Jul 2016 - Aug 2020',
    info: 'Completed a Bachelor of Engineering in Information Science and Engineering at SEA Institutions in 2020.',
  },
]

export const WorkCards = (): JSX.Element => (
  <Container>
    {workCardsData.map(
      ({
        logo,
        info,
        backSideText,
        image,
        duration,
        title,
        textColorBack,
        textColorFront,
        backgroundColorBack,
        backgroundColorFront,
      }) => (
        <FlipFlop
          backSideText={backSideText}
          backgroundColorBack={backgroundColorBack}
          backgroundColorFront={backgroundColorFront}
          duration={duration}
          image={image}
          info={info}
          key={title}
          logo={logo}
          textColorBack={textColorBack}
          textColorFront={textColorFront}
          title={title}
        />
      )
    )}
  </Container>
)
