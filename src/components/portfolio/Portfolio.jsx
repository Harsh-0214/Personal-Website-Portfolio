import React from 'react'
import './portfolio.css'
import { mainProjects, websites, repoGroups, GITHUB } from '../../data/projects'

const Portfolio = () => {
  return (
    <section id='portfolio'>
      <h5>My Recent Work</h5>
      <h2>Portfolio</h2>

      {/*====== MAIN PROJECTS =======*/}
      <div className="container portfolio__container portfolio__container-main">
        {mainProjects.map(({ title, tag, image, description, points, stack, github, demo, demoLabel }) => (
          <article className='portfolio__item' key={title}>
            <div className="portfolio__item-image">
              <img src={image} alt={`${title} preview`} loading="lazy" />
            </div>
            <h3>{title} {tag && <small className='portfolio__item-tag'>{tag}</small>}</h3>
            <p>{description}</p>
            <ul className='portfolio__item-points'>
              {points.map((point) => <li key={point}>{point}</li>)}
            </ul>
            <ul className='portfolio__item-stack' aria-label='Built with'>
              {stack.map((tech) => <li key={tech}>{tech}</li>)}
            </ul>
            <div className="portfolio__item-cta">
              <a href={github} className='btn' target="_blank" rel="noreferrer">GitHub</a>
              {demo && <a href={demo} className='btn btn-primary' target="_blank" rel="noreferrer">{demoLabel || 'Live Demo'}</a>}
            </div>
          </article>
        ))}
      </div>

      {/*====== WEBSITES =======*/}
      <div className="container portfolio__group">
        <h3>Websites</h3>
        <p>Built through <a href='https://www.striveweb.ca/' target="_blank" rel="noreferrer">Strive Web Design</a>, the agency I co-founded, and on my own.</p>
        <div className="portfolio__container">
          {websites.map(({ title, type, image, url }) => (
            <a className='portfolio__item portfolio__site' key={title} href={url} target="_blank" rel="noreferrer">
              <div className="portfolio__item-image">
                <img src={image} alt={`${title} homepage`} loading="lazy" />
              </div>
              <h4>{title}</h4>
              <small>{type}</small>
            </a>
          ))}
        </div>
      </div>

      {/*====== REST OF GITHUB =======*/}
      <div className="container portfolio__group">
        <h3>More on GitHub</h3>
        <div className="portfolio__repos">
          {repoGroups.map(({ name, repos }) => (
            <div key={name}>
              <h4>{name}</h4>
              <ul>
                {repos.map((r) => (
                  <li key={r.name}>
                    <a href={r.url} target="_blank" rel="noreferrer">{r.name}</a>
                    <small>{r.about}</small>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <a href={GITHUB} className='btn btn-primary' target="_blank" rel="noreferrer">See My GitHub</a>
      </div>
    </section>
  )
}

export default Portfolio
