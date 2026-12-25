import React from 'react'
import './about.css'
import Me from '../../assets/harsh.jpg'

import {FaAward, FaBriefcase, FaGraduationCap} from 'react-icons/fa'

const About = () => {
  return (
    <section id='about'> 
    <h5>Get to Know</h5>
    <h2>About Me</h2>
    <div className="container about__container">
      <div className="about__me">
        <div className="about__me-image">
          <img src={Me} alt="Harsh Tamakuwala"/>
        </div>
      </div>

      <div className="about__content">
        <div className="about__cards">
          <article className='about__card'>
            <FaBriefcase className='about__icon'/>
            <h5>Experience</h5>
            <small>CBC-Radio Canada and Strive Web Design</small>
          </article>
          <article className='about__card'>
            <FaGraduationCap className='about__icon'/>
            <h5>Education</h5>
            <small>B.Eng. (Honours) Software Engineering, Ontario Tech, 2026</small>
          </article>
          <article className='about__card'>
            <FaAward className='about__icon'/>
            <h5>Certifications</h5>
            <small>CCNA, AWS Cloud Practitioner, Intro to ML on AWS</small>
          </article>
        </div>
        <p>
          I'm a software engineer in Toronto and a 2026 Software Engineering graduate of Ontario Tech University. I specialize in Python backend development and automation. At CBC-Radio Canada I built network provisioning tools, and I co-founded Strive Web Design, where I build websites for small businesses. I'm looking for software engineering roles where I can build reliable systems that people use.
        </p>
        <a href="#contact" className='btn btn-primary'>Let's Talk</a>
      </div>

    </div>
    </section>
  )
}

export default About
