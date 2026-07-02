import { useEffect, useState } from 'react'

import Loader from 'react-loaders'

import WordCloud from './wordcloud'
import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const Skills = () => {
  const [letterClass, setLetterClass] = useState('text-animate')

  const skillsArray = 'Skills'.split('')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container skills-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={skillsArray}
              idx={15}
            />
            <br />
          </h1>
          <p>
            I have built a strong backend-focused foundation utilizing the Java &amp; Spring 
            Boot ecosystem to develop enterprise-grade microservices and event-driven architectures. 
            My technical capability includes managing complex, high-volume transactions with efficient 
            database design, implementing multi-DB structures (MongoDB, Oracle, MySQL, Redis), 
            and leveraging messaging systems like RabbitMQ and JMS.
          </p>
          <p>
            My experience also extends to deploying highly scalable architectures on AWS, 
            orchestrating APIs via AWS API Gateway, establishing monitoring solutions with CloudWatch, 
            and containerizing distributed applications using Docker and Kubernetes. Additionally, I focus on 
            implementing rigorous API security protocols, including AES-256 encryption, SSL/TLS, 
            JWT, and enforcing compliance architectures matching RBI and PCI-DSS requirements.
          </p>
        </div>

        <div className="tagcloud-wrap">
          <WordCloud />
        </div>
      </div>

      <Loader type="pacman" />
    </>
  )
}

export default Skills