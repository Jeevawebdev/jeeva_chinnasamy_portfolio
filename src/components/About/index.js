/* eslint-disable no-unused-vars */
import { useEffect, useState } from 'react'

import {
  faAws,
  faDocker,
  faGitAlt,
  faGithub,
  faJava,
  faLinux,
} from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Loader from 'react-loaders'

import AnimatedLetters from '../AnimatedLetters'
import './index.scss'

const About = () => {
  const aboutArray = 'About Me'.split('')

  const [letterClass, setLetterClass] = useState('text-animate')

  useEffect(() => {
    const timer = setTimeout(() => {
      setLetterClass('text-animate-hover')
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="container about-page">
        <div className="text-zone">
          <h1>
            <AnimatedLetters
              letterClass={letterClass}
              strArray={aboutArray}
              idx={15}
            />
          </h1>
          <p>
            I’m a Backend Engineer with 1 year of hands-on experience building
            enterprise-grade fintech platforms and distributed microservices on
            AWS. I specialize in Java and the Spring Boot ecosystem, AWS API
            Gateway orchestration, and implementing high-throughput message broker 
            systems.
          </p>
          <p>
            My experience extends to designing multi-database architectures, 
            configuring automated monitoring with AWS CloudWatch, and containerizing 
            services using Docker and Kubernetes. I focus on building highly secure, 
            performant systems that adhere to industry compliance standards like RBI 
            and PCI-DSS.
          </p>
        </div>

        <div className="stage-cube-cont">
          <div className="cubespinner">
            <div className="face1">
              <FontAwesomeIcon icon={faJava} color="#ED8B00" />
            </div>
            <div className="face2">
              <FontAwesomeIcon icon={faAws} color="#FF9900" />
            </div>
            <div className="face3">
              <FontAwesomeIcon icon={faDocker} color="#2496ED" />
            </div>
            <div className="face4">
              <FontAwesomeIcon icon={faLinux} color="#FCC624" />
            </div>
            <div className="face5">
              <FontAwesomeIcon icon={faGithub} color="#181717" />
            </div>
            <div className="face6">
              <FontAwesomeIcon icon={faGitAlt} color="#EC4D28" />
            </div>
          </div>
        </div>
      </div>
      <Loader type="pacman" />
    </>
  )
}

export default About