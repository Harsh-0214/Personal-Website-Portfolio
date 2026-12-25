import React from 'react'
import './services.css'
import {BiCheck} from 'react-icons/bi'

const services = [
  {
    title: 'Websites',
    points: [
      'Custom Next.js and React sites, with no page builders',
      'Landing pages, booking sites and e-commerce stores',
      'Responsive layouts for phones, tablets and laptops',
      'Deployment and hosting setup on Vercel',
    ],
  },
  {
    title: 'Backend & Cloud',
    points: [
      'REST APIs in Python with FastAPI or Django',
      'PostgreSQL databases and SQL migrations',
      'Docker deployments on Google Cloud',
      'CI/CD pipelines with GitHub Actions',
    ],
  },
  {
    title: 'Automation & AI',
    points: [
      'Python scripts that replace manual work',
      'Network automation with NetBox and Cisco Catalyst Center',
      'Business workflows with n8n and HubSpot',
      'AI features built on the Anthropic API',
    ],
  },
]

const Services = () => {
  return (
    <section id="services">
      <h5>What I Offer</h5>
      <h2 className='titles'>Services</h2>

      <div className="container services__container">
        {services.map(({ title, points }) => (
          <article className='service' key={title}>
            <div className="service__head">
              <h3>{title}</h3>
            </div>
            <ul className='service__list'>
              {points.map((point) => (
                <li key={point}>
                  <BiCheck className='service__list-icon'/>
                  <p>{point}</p>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Services
