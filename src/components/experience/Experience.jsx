import React from 'react'
import './experience.css'
import {BsPatchCheckFill} from 'react-icons/bs'

const jobs = [
  {
    role: 'Co-Founder & Lead Engineer',
    company: 'Strive Web Design',
    url: 'https://www.striveweb.ca/',
    place: 'Remote',
    dates: 'Mar 2026 – Present',
    points: [
      'Delivered 30+ websites, from landing pages to e-commerce stores, using Next.js and REST APIs deployed through Vercel.',
      'Expanded the agency into AI automation by building client workflows with n8n and HubSpot.',
    ],
  },
  {
    role: 'Software Engineering Intern',
    company: 'CBC-Radio Canada',
    place: 'Toronto, ON',
    dates: 'Sep 2024 – Aug 2025',
    points: [
      'Cut configuration time by 80% for WTI out-of-band servers with a Zero Touch Provisioning script in Python and NetBox.',
      'Replaced manual IP address and VLAN assignment with a Python/Django NetBox plugin.',
      'Built Python tooling on the Cisco Catalyst Center API that automated deployment of 100+ devices in a data center build.',
      'Built inventory automation in Google Apps Script that tracks 1,000+ networking devices across Ontario.',
    ],
  },
  {
    role: 'Director of Web Operations',
    company: 'Ontario Tech Engineering Society',
    place: 'Oshawa, ON',
    dates: 'Sep 2023 – Apr 2024',
    points: [
      'Led a team of 5+ engineers through a revamp of the society website.',
      'Improved delivery speed by 40% with Agile/Scrum, Jira and structured Git code review.',
      'Grew organic traffic by 20% through performance work and monitoring.',
    ],
  },
]

const Experience = () => {
  return (
    <section id="experience">
      <h5>Where I've Worked</h5>
      <h2>My Experience</h2>

      <div className="container experience__container">
        {jobs.map(({ role, company, url, place, dates, points }) => (
          <article key={role}>
            <h3>{role}</h3>
            <h4>{url ? <a href={url} target="_blank" rel="noreferrer">{company}</a> : company}</h4>
            <small className="text-light">{dates} | {place}</small>
            <ul className="experience__content">
              {points.map((point) => (
                <li className="experience__details" key={point}>
                  <BsPatchCheckFill className='experience__details-icon'/>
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

export default Experience
